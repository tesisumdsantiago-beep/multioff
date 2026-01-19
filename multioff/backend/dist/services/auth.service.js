"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const client_1 = __importDefault(require("../prisma/client"));
const hash_1 = require("../utils/hash");
const jwt_1 = require("../utils/jwt");
const registerUser = async (email, password) => {
    const exists = await client_1.default.user.findUnique({
        where: { email },
    });
    if (exists)
        throw new Error("El correo ya está registrado");
    const hashed = await (0, hash_1.hashPassword)(password);
    const user = await client_1.default.user.create({
        data: {
            email,
            password: hashed,
        },
    });
    return user;
};
exports.registerUser = registerUser;
const loginUser = async (email, password) => {
    const user = await client_1.default.user.findUnique({
        where: { email },
    });
    if (!user)
        throw new Error("Credenciales inválidas");
    const match = await (0, hash_1.comparePassword)(password, user.password);
    if (!match)
        throw new Error("Credenciales inválidas");
    const token = (0, jwt_1.generateToken)(user.id);
    return { user, token };
};
exports.loginUser = loginUser;
