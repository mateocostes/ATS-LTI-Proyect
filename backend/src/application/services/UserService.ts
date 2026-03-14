import { User, CreateUserInput } from '../../domain/entities/User';
import { IUserRepository } from '../../domain/repositories/IUserRepository';

/**
 * Application service — orchestrates use cases for the User domain.
 * Depends on the IUserRepository port, not a concrete implementation.
 */
export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  async getAllUsers(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async getUserById(id: string): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  async createUser(input: CreateUserInput): Promise<User> {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      const err = new Error(`A user with email '${input.email}' already exists`);
      (err as NodeJS.ErrnoException).code = 'CONFLICT';
      throw err;
    }
    return this.userRepository.create(input);
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.userRepository.deleteById(id);
  }
}
