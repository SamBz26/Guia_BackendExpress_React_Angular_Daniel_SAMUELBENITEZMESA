const bcrypt = require('bcrypt');
const UserService = require('./userService'); //Se importa para posibles validaciones adicionales
const UserModel = require('../models/UserModel');
const AppError = require('../errors/AppError');
const errorDictionary = require('../constants/httpStatus')
const httpStatus = require('../constants/httpStatus')
const { signToken } = require('../utils/jwtToken');


const AuthService = {
    async registerUser(userData) {
        // Delegamos toda la logica de creacion al UserSerice.
        // El se encarga de validar duplicados y hashear la contraseña.
        const newUser = await UserService.createUser(userData);

        // Retornamos los datos limpios
        return {
            id: newUser.id,
            nombre: newUser.nombre,
            email: newUser.email
        };
    },

    async loginUser(credentials) {
        const { email, clave } = credentials;

        // 1. Buscar usuario por email (Usamos el mdelo que ya creamos)
        const user = await UserModel.findByEmail(email);

        // 2. Verificar si existe
        if (!user) {
            // Retornamos null o lanzamos error generico
            throw new AppError('Credenciales invalidas', httpStatus.UNAUTHORIZED);
        }

        // 3. Comparar contraseñas (Texto plano vs Hash en DB)
        const isMatch = await bcrypt.compare(clave, user.clave);

        if (!isMatch) {
            throw new AppError('Credenciales invalidas', httpStatus.UNAUTHORIZED)
        }

        // 4. Generar Token JWT
        const token = signToken(user.id_usuario, user.id_rol);
        
        // 5. Retornar datos (SIN LA CLAVE)
        // Eliminamos la clave del objeto antes de enviarlo
        delete user.clave;

        return { user, token };
    }
};

module.exports = AuthService;

// Logica de Negocio (Services)
// Aqui el servicio orquesta: valida reglas de negocio (email unico), seguridad (hash de clave) y llama al modelo.