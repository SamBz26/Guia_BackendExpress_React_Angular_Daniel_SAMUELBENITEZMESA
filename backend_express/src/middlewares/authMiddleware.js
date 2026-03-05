const jwt = require('jsonwebtoken');
const { promisify } = require('util');
const UserModel = require('../models/UserModel');
const AppError = require('../errors/AppError');
const httpStatus = require('../constants/httpStatus');
const errorDictionary = require('../errors/errorDictionary');

const protect = async (req, res, next) => {
    try {
        // 1. Obtener el token del header
        let token;
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }

    if (!token) {
        throw new AppError(
            'No has iniciado sesion. Por favor ingresa para obtener acceso.',
            httpStatus.UNAUTHORIZED
        );
    }

    // 2. Verificar el token (verify)
    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

    // 3. Verificar que el usuario aun exista
    const currentUser = await UserModel.findById(decoded.id);

    if (!currentUser) {
        throw new AppError(
            'El usuario asociado a este token ya no existe.',
            httpStatus.UNAUTHORIZED
        );
    }

    // 4. Verificar si el usuario cambio la contrasena despues de emitir el token
    // Esto se hace comparando 'iat' (issued at) con un campo 'passwordChangedAt' en DB.

    // Acceso Concedido ponemos el usuario en la request para que el controlador lo use
    req.user = currentUser;
    next();

} catch (error) {
    //Capturar errores epecificos de JWT
    if (error.name === 'JsonWebTokenError') {
        return next(new AppError('Token no valido. Por favor inicia sesion de nuevo.', httpStatus.UNAUTHORIZED));
        } 
        if (error.name === 'TokenExpiredError') {
        return next(new AppError('Tu token ha expirado. Por favor inicia sesion de nuevo.', httpStatus.UNAUTHORIZED));
        }
        next(error);
    }
};

//Middleware para restringir acceso por roles
// Uso: restricTO{'Administrador'.'Empleado'}
const restrictTo = (...roles) => {
    return (req, res, next) => {
        // req.user viene del middleware protect
        if (!req.user) {
            return next(new AppError('Denes estar autenticado para acceder a este recurso.', httpStatus.UNAUTHORIZED));
        }

        //Verificar si el rol del usuario esta en la lista de roles permitidos
        if (!roles.includes(req.user.rol)) {
            return next(new AppError('No tienes permiso para realizar esta accion.', httpStatus.FORBIDDEN));
        }
        next();
    };
}

module.exports = { protect, restrictTo };
