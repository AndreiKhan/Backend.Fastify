import { NotFoundError } from '../errors/index.js'

export function createTaskService({ taskRepository }) {
  return {
    async createTask(data) {
      return taskRepository.create(data)
    },
    async getTasks({ status, priority, page = 1, limit = 20 }) {
      let items = await taskRepository.findAll()

      if (status) {
        items = items.filter((item) => item.status === status)
      }
      if (priority) {
        items = items.filter((item) => item.priority === priority)
      }

      const total = items.length
      const offset = (page - 1) * limit
      items = items.slice(offset, offset + limit)

      return { items, total, page, limit }
    },
    async getTask(id) {
      const task = await taskRepository.findById(id)
      if (!task) {
        throw new NotFoundError('Task not found')
      }
      return task
    },
    async updateTask(id, data) {
      const task = await taskRepository.findById(id)
      if (!task) {
        throw new NotFoundError('Task not found')
      }
      return taskRepository.update(id, data)
    },
    async deleteTask(id) {
      const deleted = await taskRepository.delete(id)
      if (!deleted) {
        throw new NotFoundError('Task not found')
      }
    },
  }
}
