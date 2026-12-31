import { authGuard } from "../../middleware/authGuard";
import express from 'express';
import usersController from './users.controller';

const routes = express.Router();

routes.post('/signup', usersController.userCreate);
routes.get('/', authGuard, usersController.getAllUser);
routes.get('/:email', authGuard, usersController.getSingleUser)

export const userRoutes = routes;