/**
 * User domain entity — pure TypeScript, zero framework dependencies.
 * This is the source of truth for the User concept in the domain layer.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

/**
 * Data required to create a new User.
 * The id and createdAt fields are assigned by the infrastructure layer.
 */
export type CreateUserInput = Pick<User, 'name' | 'email'>;
