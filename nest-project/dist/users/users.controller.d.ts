import { UsersService } from './users.service';
import { UpdateUserDto } from './user.dto';
import { UserDocument } from '../schemas/user.schema';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(user: UserDocument): UserDocument;
    updateProfile(user: UserDocument, updateUserDto: UpdateUserDto): Promise<UserDocument>;
    findAll(): Promise<UserDocument[]>;
    findOne(id: string): Promise<UserDocument>;
    remove(id: string): Promise<void>;
}
