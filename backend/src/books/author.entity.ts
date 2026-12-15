import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Book } from './book.entity.js';

@Entity()
export class Author {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    name: string;

    @OneToMany('Book', (book: Book) => book.author)
    books: Book[];
}