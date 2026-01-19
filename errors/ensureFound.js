export const ensureFound = (entity, message = "Recurso no encontrado") => {
    if (!entity) {
        const error = new Error(message);
        error.statusCode = 404;
        throw error;
    }
    return entity;
}