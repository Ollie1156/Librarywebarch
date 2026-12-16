import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { Book } from '../catalog/book.entity.js';
import { User } from '../users/user.entity.js';

@Entity()
export class Comment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'text' })
    content: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, { eager: true, nullable: false, onDelete: 'CASCADE' })
    user: User;

    @ManyToOne(() => Book, { nullable: false, onDelete: 'CASCADE' })
    book: Book;
}