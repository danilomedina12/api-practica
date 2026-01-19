// función para validar solo el nombre sacando la lógica del validador general
export const validarNombre = (nombre) => {
    if (!nombre || nombre.trim().length < 2) { 
        const error = new Error("el nombre debe tener al menos 2 caracteres");
        error.statusCode = 400;
        throw error;
    }
}

// una función para validar solo el email quitando complejidad al validador general
export const validarEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email || !emailRegex.test(email)) {
        const error = new Error("el email no es valido");
        error.statusCode = 400;
        throw error;
    }
}
// VALIDATOR
export const validarUsuario = ({ nombre, email }) => {
    validarNombre(nombre);
    validarEmail(email);   
};
