import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { UserService } from '../../application/services/UserService';
import { MongoUserRepository } from '../../infrastructure/repositories/MongoUserRepository';

/**
 * User routes factory.
 * Wires the dependency graph: Repository → Service → Controller → Router.
 */
export function createUserRouter(): Router {
  const router = Router();

  // Dependency injection (manual composition root)
  const userRepository = new MongoUserRepository();
  const userService = new UserService(userRepository);
  const userController = new UserController(userService);

  router.get('/', userController.getUsers);
  router.get('/:id', userController.getUserById);
  router.post('/', userController.createUser);

  return router;
}
