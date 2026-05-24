"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const databaseConfig = () => ({
    mongodb: {
        uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/furniture-store',
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'default_secret_change_me',
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
        refreshSecret: process.env.JWT_REFRESH_SECRET || 'default_refresh_secret_change_me',
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
    },
});
exports.databaseConfig = databaseConfig;
//# sourceMappingURL=db.config.js.map