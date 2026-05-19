import { z } from 'zod'

export const createTaskSchema = z.object({
  title: z.string().min(1, 'title обязателен').max(200, 'title не более 200 символов'),
  description: z.string().max(1000, 'description не более 1000 символов').optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
})

export const updateTaskSchema = z.object({
  title: z.string().min(1, 'title не может быть пустым').max(200),
  description: z.string().max(1000),
  status: z.enum(['todo', 'in_progress', 'done']),
  priority: z.enum(['low', 'medium', 'high']),
}).partial()

export const taskParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID должен быть числом'),
})

export const taskQuerySchema = z.object({
  status: z.enum(['todo', 'in_progress', 'done']).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})
