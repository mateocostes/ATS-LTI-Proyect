import { User, CreateUserInput } from '../../domain/entities/User';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { UserModel } from '../models/UserModel';

/**
 * Concrete implementation of IUserRepository backed by MongoDB via Mongoose.
 * Lives in the infrastructure layer — swappable without touching domain/application logic.
 */
export class MongoUserRepository implements IUserRepository {
  async findAll(): Promise<User[]> {
    const docs = await UserModel.find().lean({ virtuals: true });
    return docs.map((doc) => this.toEntity(doc));
  }

  async findById(id: string): Promise<User | null> {
    const doc = await UserModel.findById(id).lean({ virtuals: true });
    return doc ? this.toEntity(doc) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const doc = await UserModel.findOne({ email }).lean({ virtuals: true });
    return doc ? this.toEntity(doc) : null;
  }

  async create(input: CreateUserInput): Promise<User> {
    const doc = await UserModel.create(input);
    return this.toEntity(doc.toJSON() as Record<string, unknown>);
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await UserModel.findByIdAndDelete(id);
    return result !== null;
  }

  // ---------------------------------------------------------------------------
  // Private helpers
  // ---------------------------------------------------------------------------

  private toEntity(raw: Record<string, unknown>): User {
    return {
      id: String(raw.id ?? raw._id),
      name: String(raw.name),
      email: String(raw.email),
      createdAt: raw.createdAt instanceof Date ? raw.createdAt : new Date(String(raw.createdAt)),
    };
  }
}
