import { createTaskRepository } from './tasks/task.repository.memory.js'
import { createTaskService } from './tasks/task.service.js'

const repository = createTaskRepository()
const service = createTaskService({ taskRepository: repository })

const task = await service.createTask({ title: 'Тест1', priority: 'high' })
console.log('создано: ', task)

await service.createTask({ title: 'Тест2' })

const all = await service.getTasks({})
console.log('все задачи: ', all)

const filtered = await service.getTasks({ priority: 'high' })
console.log('задачи с high:', filtered)

try {
  await service.getTask('23542')
} catch (err) {
  console.log('вызываемая ошибка не найдено:', err.message)
}

process.exit(0)
