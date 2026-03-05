module.exports = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        // Solo mostrar stack trace en desarrollo
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
}

// errorHandles se encarga de manejar los errores que ocurren en la aplicación. Si ocurre un error, se establece el código de estado y el mensaje de error, y se envía una respuesta JSON al cliente con esta información. Además, si la aplicación está en modo desarrollo, también se incluye el stack trace del error para facilitar la depuración.
// el stock trace es una representación de la pila de llamadas en el momento en que ocurrió el error, lo que puede ayudar a los desarrolladores a identificar dónde y por qué ocurrió el error. Sin embargo, en un entorno de producción, es recomendable no mostrar esta información para evitar exponer detalles internos de la aplicación a los usuarios finales.
