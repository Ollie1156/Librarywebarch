import {
    Check,
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
    Unique,
} from 'typeorm';
import { Book } from '../catalog/book.entity.js';
import { User } from '../users/user.entity.js';
import { ReadingStatus } from './reading-status.enum.js';

@Entity()
@Unique(['user', 'book'])
@Check('"rating" IS NULL OR ("rating" >= 1 AND "rating" <= 5)')
export class LibraryEntry {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
    user: User;

    @ManyToOne(() => Book, { eager: true, nullable: false, onDelete: 'CASCADE' })
    book: Book;

    @Column({ type: 'enum', enum: ReadingStatus, default: ReadingStatus.TO_READ })
    status: ReadingStatus;

    @Column({ type: 'int', nullable: true })
    rating: number | null;

    @CreateDateColumn({ type: 'date' })
    addedDate: Date;

    @Column({ type: 'date', nullable: true })
    readDate: Date | null;

    changeStatus(status: ReadingStatus): void {
        this.status = status;
        this.readDate = status === ReadingStatus.READ ? new Date() : null;
    }

    markAsRead(): void {
        this.changeStatus(ReadingStatus.READ);
    }

    rate(stars: number): void {
        if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
            throw new Error('A rating must be an integer from 1 to 5');
        }
        this.rating = stars;
    }
}