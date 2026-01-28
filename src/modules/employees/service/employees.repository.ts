import type { Employee } from '../model/employee'

const STORAGE_KEY = 'employees-list.employees.v1'

type PersistedState = {
  employees: Employee[]
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function coerceEmployeeArray(value: unknown): Employee[] {
  if (!Array.isArray(value)) return []

  return value
    .filter((item) => isRecord(item))
    .map((item) => item as unknown as Employee)
    .filter((e) =>
      typeof e.id === 'string' &&
      typeof e.firstName === 'string' &&
      typeof e.lastName === 'string' &&
      typeof e.address === 'string' &&
      typeof e.age === 'number' &&
      typeof e.experienceYears === 'number' &&
      typeof e.createdAt === 'number' &&
      typeof e.updatedAt === 'number',
    )
}

export function loadEmployees(): Employee[] {
  if (typeof window === 'undefined') return []

  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return []

  try {
    const parsed: unknown = JSON.parse(raw)

    if (isRecord(parsed) && 'employees' in parsed) {
      return coerceEmployeeArray((parsed as PersistedState).employees)
    }

    return []
  } catch {
    return []
  }
}

export function saveEmployees(employees: Employee[]): void {
  if (typeof window === 'undefined') return

  const state: PersistedState = { employees }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
