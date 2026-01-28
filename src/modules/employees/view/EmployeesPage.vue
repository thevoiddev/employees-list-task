<script setup lang="ts">
import { computed, ref } from 'vue'

import { useEmployeesStore } from '../controller/employees.store'
import type { EmployeeDraft, EmployeeId } from '../model/employee'
import { createEmptyDraft } from '../model/employee'

import EmployeeFormModal from './components/EmployeeFormModal.vue'
import EmployeesTable from './components/EmployeesTable.vue'

const store = useEmployeesStore()

const open = ref(false)
const mode = ref<'create' | 'edit'>('create')
const editingId = ref<EmployeeId | null>(null)

const initialDraft = ref<EmployeeDraft>(createEmptyDraft())

const employees = computed(() => store.employees)

function openCreate(): void {
  mode.value = 'create'
  editingId.value = null
  initialDraft.value = createEmptyDraft()
  open.value = true
}

function openEdit(id: EmployeeId): void {
  const employee = store.getById(id)
  if (!employee) return

  mode.value = 'edit'
  editingId.value = id
  initialDraft.value = {
    firstName: employee.firstName,
    lastName: employee.lastName,
    experienceYears: employee.experienceYears,
    age: employee.age,
    address: employee.address,
  }
  open.value = true
}

function submit(draft: EmployeeDraft): void {
  if (mode.value === 'create') {
    store.add(draft)
    return
  }

  if (!editingId.value) return
  store.update(editingId.value, draft)
}

function remove(id: EmployeeId): void {
  const employee = store.getById(id)
  const label = employee ? `${employee.lastName} ${employee.firstName}` : ''
  const ok = window.confirm(label ? `Удалить сотрудника: ${label}?` : 'Удалить сотрудника?')
  if (!ok) return
  store.remove(id)
}

const modalTitle = computed(() => (mode.value === 'create' ? 'Добавить сотрудника' : 'Редактировать сотрудника'))
</script>

<template>
  <div class="page">
    <div class="header">
      <div>
        <h1 class="title">Сотрудники</h1>
        <div class="subtitle">Редактируемый список сотрудников с сохранением в localStorage</div>
      </div>
      <button class="primary" type="button" @click="openCreate">Добавить</button>
    </div>

    <EmployeesTable :employees="employees" @edit="openEdit" @remove="remove" />

    <EmployeeFormModal v-model:open="open" :title="modalTitle" :initial-draft="initialDraft" @submit="submit" />
  </div>
</template>

<style scoped>
.page {
  width: 100%;
  padding: 28px 0;
  display: grid;
  gap: 16px;
}

.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.title {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
}

.subtitle {
  margin-top: 6px;
  opacity: 0.75;
}

.primary {
  height: 38px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid hsla(160, 100%, 37%, 1);
  background: hsla(160, 100%, 37%, 1);
  color: #fff;
  cursor: pointer;
}
</style>
