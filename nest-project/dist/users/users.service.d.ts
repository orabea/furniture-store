import { Model } from 'mongoose';
import { UserDocument } from '../schemas/user.schema';
import { CreateUserDto, UpdateUserDto } from './user.dto';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    create(createUserDto: CreateUserDto): Promise<UserDocument>;
    findAll(): Promise<UserDocument[]>;
    findById(id: string): Promise<UserDocument>;
    findByEmail(email: string, withPassword?: boolean): Promise<UserDocument | null>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<UserDocument>;
    updateRefreshToken(id: string, refreshToken: string | null): Promise<void>;
    remove(id: string): Promise<void>;
}
