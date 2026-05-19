import { ValidationError } from '../errors/index.js'

export function validate(schemas) {
  return async function (request) {
    for (const [target, schema] of Object.entries(schemas)) {
      const result = schema.safeParse(request[target])

      if (!result.success) {
        const message = result.error.issues.map((i) => i.message).join('; ')
        throw new ValidationError(message)
      }

      request[target] = result.data
    }
  }
}