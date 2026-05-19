import { readFile, writeFile, mkdir } from 'fs/promises'
import { dirname } from 'path'

export function createTaskFileRepository({ filePath }) {
  async function readData() {
    try {
      const content = await readFile(filePath, 'utf8')
      return JSON.parse(content)
    } catch {
      return { tasks: [], nextId: 1 }
    }
  }

  async function writeData(data) {
    await mkdir(dirname(filePath), { recursive: true })
    await writeFile(filePath, JSON.stringify(data, null, 2), 'utf8')
  }

  return {
    async findAll() {
      const data = await readData()
      return data.tasks
    },
    async findById(id) {
      const data = await readData()
      return data.tasks.find((task) => task.id === id) || null
    },
    async create(taskData) {
      const data = await readData()
      const now = new Date().toISOString()
      const task = {
        id: String(data.nextId++),
        title: taskData.title,
        description: taskData.description,
        status: 'todo',
        priority: taskData.priority,
        createdAt: now,
        updatedAt: now,
      }
      data.tasks.push(task)
      await writeData(data)
      return task
    },
    async update(id, taskData) {
      const data = await readData()
      const index = data.tasks.findIndex((t) => t.id === id)
      if (index === -1) {
        return null
      }
      data.tasks[index] = {
        ...data.tasks[index],
        ...taskData,
        updatedAt: new Date().toISOString(),
      }
      await writeData(data)
      return data.tasks[index]
    },
    async delete(id) {
      const data = await readData()
      const index = data.tasks.findIndex((t) => t.id === id)
      if (index === -1) {
        return false
      }
      data.tasks.splice(index, 1)
      await writeData(data)
      return true
    },
  }
}
