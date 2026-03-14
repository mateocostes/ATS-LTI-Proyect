import { User, CreateUserInput } from '../entities/User';

/**
 * Port (interface) for User persistence.
 * The application layer depends on this abstraction, not on any specific
 * database driver — following the Dependency Inversion Principle.
 */
export interface IUserRepository {
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(input: CreateUserInput): Promise<User>;
  deleteById(id: string): Promise<boolean>;
}
