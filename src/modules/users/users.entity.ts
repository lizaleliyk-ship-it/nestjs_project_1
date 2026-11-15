//при использовании ОRM систем(для взаимодействия с ДБ) тут будет класс, который напрямую отображается в таблицу в БД
//каждый экземпляр класса представляет собой отдельную строку в таблице БД

import {ROLE} from './enums/role.enum.js';
import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity()
class User{
    @PrimaryGeneratedColumn({name: "id"})
    id: number;
    @Column({name: "email", nullable: false, unique: true})
    email: string;
    @Column({name: "password",nullable: false, unique: false})
    password: string;
    @Column({name: "name",nullable: false, unique: false})
    name: string;
    @Column({name: "role",nullable: false, unique: false, type: "enum", enum: ROLE,})
    role: ROLE;
    @Column({name: "active",nullable: false, unique: false})
    active: boolean;
}
export {User};