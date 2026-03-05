const AuthService = require('../services/authService');
const { validateRegister, validateLogin } = require('../validators/authValidator');
const AppError = require('../errors/AppError');
const httpStatus = require('../constants/httpStatus');

const AuthController = {
    //Controlador para el registro de usuarios
    async register(req, res, next) {
        try {
            // 1.Validacion de estructura (zod) // Zod es un validador de esquemas para TypeScript y JavaScript que permite definir y validar la estructura de los datos de manera sencilla y eficiente.
            const validation = validateRegister(req.body);

            if (!validation.success) {
                //Formateamos los errores de Zod
                const errorMessage = validation.error.errors.map(e => e.message).join(', ');
                throw new AppError(errorMessage, httpStatus.BAD_REQUEST);
            }

            // 2. Llamada al servicio
            const user = await AuthService.registerUser(validation.data);

            // 3. Respuesta
            res.status(httpStatus.CREATED).json({
                status: 'success',
                data: user
            });
        } catch (error) {
            next(error); //pasa el error al Global Error Handler
        }
    },

    //Controlador para el login de usuarios
    async login(req, res, next) {
        try {
            // 1.Validacion de estructura (zod)
            const validation = validateLogin(req.body);

            if (!validation.success) {
                const errorMessage = validation.error.errors.map(e => e.message).join(', ');
                throw new AppError(errorMessage, httpStatus.BAD_REQUEST);
            }

            // 2. Logica de servicio
            const {user, token} = await AuthService.loginUser(validation.data);
            
            // 3. Respuesta cliente
            res.status(httpStatus.OK).json({
                status: 'success',
                token, //El frontend guardara esto
                data: user
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = AuthController;

//El c ontrolador recibe la peticion HTTP, valida el formato con Zod, llama el servicio y devuelve una respuesta. No contiene logica.