const PermisoModel = require('../models/permisoModel');
const catchAsync = require('../errors/catchAsync');
const AppError = require('../errors/AppError');

//GET /api/permiso - Obtener todos los permisos
exports.getAllPermisos = catchAsync(async (req, res, next) => {
    const permisos = await PermisoModel.findAll();

    res.status(200).json({
        status: 'success',
        results: permisos.length,
        data: permisos
    });
});

//GET /api/permiso/:id - Obtener un permiso por ID
exports.getPermisoById = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const permiso = await PermisoModel.findByPk(id);

    if (!permiso) {
        return next(new AppError('Permiso no encontrado', 404));
    }

    res.status(200).json({
        status: 'success',
        data: permiso
    });
});

//POST /api/permiso - Crear un nuevo permiso
exports.createPermiso = catchAsync(async (req, res, next) => {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
        return next(new AppError('El nombre del permiso es obligatorio', 400));
    }
    
    const permisoId = await PermisoModel.create({ nombre, descripcion });
    const permiso = await PermisoModel.findByPk(permisoId);

    res.status(201).json({
        status: 'success',
        data: permiso
    });
});

//PUT /api/permiso/:id - Actualizar un permiso existente
exports.updatePermiso = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    const affectedRows = await PermisoModel.update(id, { nombre, descripcion });

    if (affectedRows === 0) {
        return next(new AppError('No se encontro el permiso con ese ID', 404));
    }

    res.status(200).json({
        status: 'success',
        message: 'Permiso actualizado correctamente'
    });
});

// DELETE /api/permisos/:id - Eliminar un permiso
exports.deletePermiso = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const affectedRows = await PermisoModel.delete(id);

    if (affectedRows === 0) {
        return next(new AppError('No se encontro el permiso con ese ID', 404));
    }

    res.status(200).json({
        status: 'success',
        message: 'Permiso eliminado correctamente'
    });
});
