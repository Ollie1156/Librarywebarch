import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Author } from './author.entity.js'; // parce qu'un livre est relier à un autheur et un genre
import { Genre } from './genre.entity.js';

@Entity()
export class Book {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column({ type: 'int', nullable: true })
    publicationYear: number | null;

    @ManyToOne(() => Author, { eager: true, nullable: false })
    author: Author;

    @ManyToOne(() => Genre, { eager: true, nullable: false })
    genre: Genre;
}