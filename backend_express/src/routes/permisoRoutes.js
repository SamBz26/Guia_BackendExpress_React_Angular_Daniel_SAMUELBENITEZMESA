const express = require('express');
const router = express.Router();
const permisoController = require('../controllers/permisoController');
const { protect } = require('../middlewares/authMiddleware');
const { restrictTo } = require('../middlewares/roleMiddleware');

// Todas las rutas requieren autenticacion
router.use(protect);

router.route('/')
    .get(restrictTo('Leer'), permisoController.getAllPermisos) // Obtener todos los permisos (requiere permiso Leer)
    .post(restrictTo('Crear'), permisoController.createPermiso); // Crear un nuevo permiso (requiere permiso Crear)

router.route('/:id')
    .get(restrictTo('Leer'), permisoController.getPermisoById) // Obtener un permiso por ID (requiere permiso Leer)
    .put(restrictTo('Actualizar'), permisoController.updatePermiso) // Actualizar un permiso por ID (requiere permiso Actualizar)
    .delete(restrictTo('Eliminar'), permisoController.deletePermiso); // Eliminar un permiso por ID (requiere permiso Eliminar)

module.exports = router;