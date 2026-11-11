export function verificarSesion(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    return res.status(401).json({
        mensaje: "Debes iniciar sesión para acceder"
    });
}
