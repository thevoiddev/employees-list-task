import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

import type { Employee, EmployeeDraft, EmployeeId } from '../model/employee'
import { createEmployeeFromDraft, updateEmployeeFromDraft } from '../model/employee'
import { loadEmployees, saveEmployees } from '../service/employees.repository'

export const useEmployeesStore = defineStore('employees', () => {
  const employees = ref<Employee[]>(loadEmployees())

  watch(
    employees,
    (value) => {
      saveEmployees(value)
    },
    { deep: true },
  )

  const employeesSorted = computed(() => {
    return [...employees.value].sort((a, b) => {
      const ln = a.lastName.localeCompare(b.lastName, 'ru')
      if (ln !== 0) return ln
      const fn = a.firstName.localeCompare(b.firstName, 'ru')
      if (fn !== 0) return fn
      return a.createdAt - b.createdAt
    })
  })

  function getById(id: EmployeeId): Employee | undefined {
    return employees.value.find((e) => e.id === id)
  }

  function add(draft: EmployeeDraft): Employee {
    const employee = createEmployeeFromDraft(draft)
    employees.value = [...employees.value, employee]
    return employee
  }

  function update(id: EmployeeId, draft: EmployeeDraft): Employee | undefined {
    const current = getById(id)
    if (!current) return undefined

    const updated = updateEmployeeFromDraft(current, draft)
    employees.value = employees.value.map((e) => (e.id === id ? updated : e))
    return updated
  }

  function remove(id: EmployeeId): void {
    employees.value = employees.value.filter((e) => e.id !== id)
  }

  return {
    employees: employeesSorted,
    getById,
    add,
    update,
    remove,
  }
})
