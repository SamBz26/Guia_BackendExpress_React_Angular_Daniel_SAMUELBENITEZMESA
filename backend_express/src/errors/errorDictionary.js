const httpStatus = require('../constants/httpStatus');

module.exports = {
    EMAIL_EXISTS: {
        message: 'El correo electronico ya esta registrado.',
        statusCode: httpStatus.BAD_REQUEST
    },
    INVALID_DATA: {
        message: 'Los datos proporcionados no son validos.',
        statusCode: httpStatus.BAD_REQUEST
    },
    DB_ERROR: {
        message: 'Error de la conexion con la base de datos.',
        statusCode: httpStatus.INTERNAL_SERVER_ERROR
    },
};