import { Request, Response, NextFunction } from 'express';
import { UserService } from '../../application/services/UserService';
import { createUserSchema } from '../validators/userValidator';

/**
 * User controller — translates HTTP requests into service calls and
 * serialises domain objects back to HTTP responses.
 * All business logic lives in UserService, not here.
 */
export class UserController {
  constructor(private readonly userService: UserService) {}

  getUsers = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await this.userService.getAllUsers();
      res.status(200).json({ status: 'success', data: users });
    } catch (err) {
      next(err);
    }
  };

  createUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Validate request — throws ZodError on failure
      const { body } = createUserSchema.parse({ body: req.body as unknown });
      const user = await this.userService.createUser(body);
      res.status(201).json({ status: 'success', data: user });
    } catch (err) {
      next(err);
    }
  };

  getUserById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.userService.getUserById(req.params.id);
      if (!user) {
        res.status(404).json({ status: 'error', message: 'User not found' });
        return;
      }
      res.status(200).json({ status: 'success', data: user });
    } catch (err) {
      next(err);
    }
  };
}
