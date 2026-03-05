const RoleModel = require('../models/roleModel');
const catchAsync = require('../errors/catchAsync');
const AppError = require('../errors/AppError');

// Get /api/roles - Obtener todos los roles (con sus permisos)
exports.getAllRoles = catchAsync(async (req, res, next) => {
    const roles = await RoleModel.findAll();

    // Agregar permisos a cada rol
    const rolesWithPermissions = await Promise.all(
        roles.map(async (role) => {
            const permissions = await role.getPermissionsWithIdByRoleId(role.id_rol);
            return {
                ...role,
                permissions: permissions
            };
        })
    );

    res.status(200).json({
        status: 'success',
        results: rolesWithPermissions.length,
        data: rolesWithPermissions
    });
});

// GET /api/roles/:id - Obtener un rol por ID (con sus permisos)
exports.getRoleById = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const role = await RoleModel.findByPk(id);

    if (!role) {
        return next(new AppError('No se encontro el rol con ese ID', 404));
    }

    // Obtener los permisos del rol con sus IDs para edicion
    const permissions = await role.getPermissionsWithIdByRoleId(id);

    // Agregar permisos al objeto rol
    role.permisos = permissions;

    res.status(200).json({
        status: 'success',
        data: role
    });
});

// Post /api/roles - Crear un nuevo rol
exports.createRole = catchAsync(async (req, res, next) => {
    const { nombre, descripcion} = req.body;

    if (!nombre) {
        return next(new AppError('El nombre del rol es obligatorio', 400));
    }

    const roleId = await RoleModel.create({ nombre, descripcion });
    const role = await RoleModel.findByPk(roleId);

    res.status(201).json({
        status: 'success',
        data: role
    });
});

// PUT /api/roles/:id - Actualizar un rol existente
exports.updateRole = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    const affectedRows = await RoleModel.update({ nombre, descripcion }, { where: { id_rol: id } });

    if (affectedRows[0] === 0) {
        return next(new AppError('No se encontro el rol con ese ID', 404));
    }

    reds.status(200).json({
        status: 'success',
        message: 'Rol actualizado correctamente'
    });
});

// DELETE /api/roles/:id - Eliminar un rol
exports.deleteRole = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const affectedRows = await RoleModel.delete(id);
    
    if (affectedRows === 0) {
        return next(new AppError('No se encontro el rol con ese ID', 404));
    }

    res.status(204).json({
        status: 'success',
        message: 'Rol eliminado correctamente'
    });
});

// PUT /api/roles/:id/permissions - Asignar permisos a un rol
exports.assignPermissions = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const { permissionIds } = req.body;

    if (!Array.isArray(permissionIds)) {
        return next(new AppError('permissionIds debe ser un array', 400));
    }

    await RoleModel.assingPermissions(id, permissionIds);

    res.status(200).json({
        status: 'success',
        message: 'Permisos asignados al rol correctamente'
    });
});
    

