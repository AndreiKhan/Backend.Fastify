export function createTaskRepository() {
  const tasks = new Map()
  let nextId = 1

  return {
    findAll() {
      return Array.from(tasks.values())
    },
    findById(id) {
      return tasks.get(id) || null
    },
    create(data) {
      const now = new Date().toISOString()
      const task = {
        id: String(nextId++),
        title: data.title,
        description: data.description,
        status: 'todo',
        priority: data.priority,
        createdAt: now,
        updatedAt: now,
      }
      tasks.set(task.id, task)
      return task
    },
    update(id, data) {
      const task = tasks.get(id)
      if (!task) return null
      const updated = { ...task, ...data, updatedAt: new Date().toISOString() }
      tasks.set(id, updated)
      return updated
    },
    delete(id) {
      return tasks.delete(id)
    },
  }
}
