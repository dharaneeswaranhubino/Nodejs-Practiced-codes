const AuthService = require("../services/authService")

const authMiddleware = (req, res, next) => {
    const password = req.headers['password'];
    if (!password) {
        return res.status(400).send("password required")
    } if (!AuthService.validatePassword(password)) {
        return res.status(400).send("invalid password")
    }
    next();
 
}
module.exports = authMiddleware;
 