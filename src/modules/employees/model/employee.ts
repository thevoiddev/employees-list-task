export type EmployeeId = string

export type EmployeeField = 'firstName' | 'lastName' | 'experienceYears' | 'age' | 'address'

export type EmployeeValidationErrors = Partial<Record<EmployeeField, string>>

export type EmployeeDraft = {
  firstName: string
  lastName: string
  experienceYears: number
  age: number
  address: string
}

export type Employee = EmployeeDraft & {
  id: EmployeeId
  createdAt: number
  updatedAt: number
}

export function createEmptyDraft(): EmployeeDraft {
  return {
    firstName: '',
    lastName: '',
    experienceYears: 0,
    age: 18,
    address: '',
  }
}

export function normalizeDraft(input: {
  firstName: unknown
  lastName: unknown
  experienceYears: unknown
  age: unknown
  address: unknown
}): EmployeeDraft {
  const firstName = typeof input.firstName === 'string' ? input.firstName.trim() : ''
  const lastName = typeof input.lastName === 'string' ? input.lastName.trim() : ''
  const address = typeof input.address === 'string' ? input.address.trim() : ''

  const experienceYearsRaw =
    typeof input.experienceYears === 'number'
      ? input.experienceYears
      : typeof input.experienceYears === 'string'
        ? Number(input.experienceYears)
        : 0

  const ageRaw =
    typeof input.age === 'number' ? input.age : typeof input.age === 'string' ? Number(input.age) : 0

  return {
    firstName,
    lastName,
    address,
    experienceYears: Number.isFinite(experienceYearsRaw) ? experienceYearsRaw : 0,
    age: Number.isFinite(ageRaw) ? ageRaw : 0,
  }
}

export function validateDraft(draft: EmployeeDraft): EmployeeValidationErrors {
  const errors: EmployeeValidationErrors = {}

  if (!draft.firstName) errors.firstName = 'Введите имя'
  if (!draft.lastName) errors.lastName = 'Введите фамилию'
  if (!draft.address) errors.address = 'Введите адрес'

  if (!Number.isFinite(draft.age)) {
    errors.age = 'Возраст должен быть числом'
  } else if (draft.age < 14 || draft.age > 120) {
    errors.age = 'Возраст должен быть в диапазоне 14–120'
  }

  if (!Number.isFinite(draft.experienceYears)) {
    errors.experienceYears = 'Стаж должен быть числом'
  } else if (draft.experienceYears < 0 || draft.experienceYears > 80) {
    errors.experienceYears = 'Стаж должен быть в диапазоне 0–80'
  } else if (draft.experienceYears > draft.age) {
    errors.experienceYears = 'Стаж не может быть больше возраста'
  }

  return errors
}

export function hasErrors(errors: EmployeeValidationErrors): boolean {
  return Object.keys(errors).length > 0
}

export function createEmployeeId(): EmployeeId {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  const rand = Math.random().toString(16).slice(2)
  return `emp_${Date.now()}_${rand}`
}

export function createEmployeeFromDraft(draft: EmployeeDraft, now = Date.now()): Employee {
  return {
    id: createEmployeeId(),
    ...draft,
    createdAt: now,
    updatedAt: now,
  }
}

export function updateEmployeeFromDraft(
  employee: Employee,
  draft: EmployeeDraft,
  now = Date.now(),
): Employee {
  return {
    ...employee,
    ...draft,
    updatedAt: now,
  }
}
