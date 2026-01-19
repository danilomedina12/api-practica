export const errorHandler = (err, req, res, next) => {
    console.error("Error detectado: ", err);

    // error de violación de unicidad (email duplicado)
    if(err.code === '23505') {
        // transformar el error técnico de SQL en algo lindo para el usuario
        return res.status(409).json({
            status: 'fail',
            message: 'El email ya existe.'
        });
    }

    // error de validación
    const statusCode = err.statusCode || 500;
    const status = err.status || "Error";

    // respuesta final
    res.status(statusCode).json({
        status: status,
        error: err.message,
    });
}