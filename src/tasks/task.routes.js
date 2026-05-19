import { validate } from '../plugins/zod-validator.js'
import {
  createTaskSchema,
  updateTaskSchema,
  taskParamsSchema,
  taskQuerySchema,
} from '../schemas/task.schema.js'

export function registerTaskRoutes(fastify, controller) {
  fastify.post('/api/tasks', {
    preHandler: [validate({ body: createTaskSchema })],
  }, (req, reply) => {
    return controller.create(req, reply)
  })

  fastify.get('/api/tasks', {
    preHandler: [validate({ query: taskQuerySchema })],
  }, (req, reply) => {
    return controller.getAll(req, reply)
  })

  fastify.get('/api/tasks/:id', {
    preHandler: [validate({ params: taskParamsSchema })],
  }, (req, reply) => {
    return controller.getOne(req, reply)
  })

  fastify.patch('/api/tasks/:id', {
    preHandler: [validate({ params: taskParamsSchema, body: updateTaskSchema })],
  }, (req, reply) => {
    return controller.update(req, reply)
  })

  fastify.delete('/api/tasks/:id', {
    preHandler: [validate({ params: taskParamsSchema })],
  }, (req, reply) => {
    return controller.remove(req, reply)
  })
}
