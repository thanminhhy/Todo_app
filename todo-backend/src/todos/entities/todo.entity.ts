import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn as CreatedAtColumn,
  UpdateDateColumn as UpdatedAtColumn,
} from 'typeorm';

@Entity()
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ default: false })
  isDone: boolean;

  @CreatedAtColumn()
  createdAt: Date;

  @UpdatedAtColumn()
  updatedAt: Date;
}
