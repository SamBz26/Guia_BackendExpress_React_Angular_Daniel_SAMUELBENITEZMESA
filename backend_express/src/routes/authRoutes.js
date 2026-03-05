const express = require('express');
const AuthController = require('../controllers/authController');
// const { protect } = require('../middleware/authMiddleware'); // Proteger una ruta
// const { restricTo } = require('../middleware/roleMiddleware'); // Restriccion segun roles

const router = express.Router();

// Importaciones de las rutas de autenticacion
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

// // --- Ruta protegida (prueba) ---
// router.get('/perfil', protect, (req, res) => {
//     res.status(200).json({
//         status: 'success',
//         message: 'Si ves esto, es porque tienes un token valido',
//         user: req.user // Aqui veras los datos que el middleware inyecto
//     });
// });

// // --- Ruta segun el rol para quien pueda 'Eliminar' (prueba) ---
// router.delete('/borrar-sistema', protect, restricTo('Eliminar'), (req, res) => {
//     res.status(200).json({
//         status: 'success',
//         message: 'ACCESO VIP: Tienes permiso para Eliminar. El sistema ha sido borrado (mentira, es una prueba)'
//     });
// });

module.exports = router;
// Se definen los endpoints