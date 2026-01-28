<script setup lang="ts">
import type { Employee, EmployeeId } from '../../model/employee'

defineProps<{
  employees: Employee[]
}>()

const emit = defineEmits<{
  (e: 'edit', id: EmployeeId): void
  (e: 'remove', id: EmployeeId): void
}>()

function onEdit(id: EmployeeId): void {
  emit('edit', id)
}

function onRemove(id: EmployeeId): void {
  emit('remove', id)
}
</script>

<template>
  <div class="tableWrap">
    <table class="table">
      <thead>
        <tr>
          <th>Имя</th>
          <th>Фамилия</th>
          <th class="num">Стаж</th>
          <th class="num">Возраст</th>
          <th>Адрес</th>
          <th class="actions">Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="e in employees" :key="e.id">
          <td>{{ e.firstName }}</td>
          <td>{{ e.lastName }}</td>
          <td class="num">{{ e.experienceYears }}</td>
          <td class="num">{{ e.age }}</td>
          <td class="address">{{ e.address }}</td>
          <td class="actions">
            <button class="btn" type="button" @click="onEdit(e.id)">Редактировать</button>
            <button class="btn danger" type="button" @click="onRemove(e.id)">Удалить</button>
          </td>
        </tr>
        <tr v-if="employees.length === 0">
          <td class="empty" colspan="6">Сотрудники не добавлены</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.tableWrap {
  width: 100%;
  overflow: auto;
  border: 1px solid var(--color-border);
  border-radius: 12px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 860px;
}

th,
td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--color-border);
  vertical-align: top;
  text-align: left;
}

thead th {
  background: var(--color-background-soft);
  font-weight: 600;
  position: sticky;
  top: 0;
  z-index: 1;
}

.num {
  text-align: right;
  white-space: nowrap;
}

.address {
  min-width: 260px;
}

.actions {
  width: 240px;
  white-space: nowrap;
}

.btn {
  height: 32px;
  padding: 0 10px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: transparent;
  color: inherit;
  cursor: pointer;
  margin-right: 8px;
}

.btn.danger {
  border-color: rgba(209, 59, 59, 0.5);
  color: #d13b3b;
}

.empty {
  padding: 18px 12px;
  opacity: 0.75;
}
</style>
