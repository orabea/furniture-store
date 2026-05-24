import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, RefreshTokenDto } from './auth.dto';
import { UserDocument } from 'src/schemas/user.schema';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
        message: string;
        user: {
            id: any;
            name: string;
            email: string;
            role: import("src/schemas/user.schema").UserRole;
        };
    }>;
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        message: string;
        user: {
            id: any;
            name: string;
            email: string;
            role: import("src/schemas/user.schema").UserRole;
        };
    }>;
    logout(user: UserDocument): Promise<{
        message: string;
    }>;
    refresh(user: UserDocument, refreshTokenDto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
