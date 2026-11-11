export function verificarRol(rolPermitido) {
    return (req, res, next) => {
        if (!req.isAuthenticated()) {
            return res.status(401).json({
                mensaje: "No has iniciado sesión"
            });
        }

        if (req.user.rol !== rolPermitido) {
            return res.status(403).json({
                mensaje: "No tienes permisos"
            });
        }

        next();
    };
}
