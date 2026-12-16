import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { Author } from './catalog/author.entity.js';
import { Book } from './catalog/book.entity.js';
import { Genre } from './catalog/genre.entity.js';
import { User } from './users/user.entity.js';
import { LibraryEntry } from './library/library-entry.entity.js';
import { Comment } from './comments/comment.entity.js';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [User, Author, Genre, Book, LibraryEntry, Comment],
      synchronize: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
