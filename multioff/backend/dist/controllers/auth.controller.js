"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const auth_service_1 = require("../services/auth.service");
const register = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await (0, auth_service_1.registerUser)(email, password);
        res.json({
            message: "Usuario registrado correctamente",
            user: { id: user.id, email: user.email },
        });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const data = await (0, auth_service_1.loginUser)(email, password);
        res.json({
            message: "Login exitoso",
            token: data.token,
            user: { id: data.user.id, email: data.user.email },
        });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.login = login;
