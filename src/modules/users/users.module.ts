import {Module} from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';


import {User} from './users.entity.js';
import {UsersService} from './users.service.js'
import { UserRepository} from './users.repository.js';


@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [UserRepository, UsersService],
    exports: [UsersService],
})
class UsersModule {}

export {UsersModule};

