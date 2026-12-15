import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { Author } from './author.entity.js';
import { Genre } from './genre.enum.js';
import { ReadingStatus } from './reading-status.enum.js';

@Entity()
export class Book {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @ManyToOne(() => Author, (author) => author.books, {
        eager: true,
        nullable: false,
    })
    author: Author;

    @Column({ type: 'enum', enum: Genre, default: Genre.OTHER })
    genre: Genre;

    @Column({ type: 'enum', enum: ReadingStatus, default: ReadingStatus.TO_READ })
    status: ReadingStatus;

    @CreateDateColumn({ type: 'date' })
    addedDate: Date;

    @Column({ type: 'date', nullable: true })
    readDate: Date | null;

    markAsRead(): void {
        this.status = ReadingStatus.READ;
        this.readDate = new Date();
    }
}