const express = require('express');
const router = express.Router();
const roleController = require('../controllers/roleController');
const { protect } = require('../middlewares/authMiddleware');
const { restrictTo } = require('../middlewares/roleMiddleware');

// Todas las rutas requieren autenticacion
router.use(protect);

router.route('/')
    .get(restrictTo('Leer'), roleController.getAllRoles) // Obtener todos los roles (requiere permiso Leer)
    .post(restrictTo('Crear'), roleController.createRole); // Crear un nuevo rol (requiere permiso Crear)

router.route('/:id')
    .get(restrictTo('Leer'), roleController.getRoleById) // Obtener un rol por ID (requiere permiso Leer)
    .put(restrictTo('Actualizar'), roleController.updateRole) // Actualizar un rol por ID (requiere permiso Actualizar)
    .delete(restrictTo('Eliminar'), roleController.deleteRole); // Eliminar un rol por ID (requiere permiso Eliminar)

router.put('/:id/permisos', restrictTo('Actualizar'), roleController.assignPermissions);

module.exports = router;