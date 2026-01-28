<script setup lang="ts">
import { computed, reactive, watch } from 'vue'

import type { EmployeeDraft, EmployeeValidationErrors } from '../../model/employee'
import { hasErrors, normalizeDraft, validateDraft } from '../../model/employee'

const props = defineProps<{
  open: boolean
  title: string
  initialDraft: EmployeeDraft
}>()

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
  (e: 'submit', value: EmployeeDraft): void
}>()

const model = reactive<EmployeeDraft>({ ...props.initialDraft })
const errors = reactive<EmployeeValidationErrors>({})

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) return
    Object.assign(model, props.initialDraft)
    Object.keys(errors).forEach((k) => {
      delete (errors as Record<string, unknown>)[k]
    })
  },
)

const canSubmit = computed(() => {
  const nextErrors = validateDraft(model)
  return !hasErrors(nextErrors)
})

function close(): void {
  emit('update:open', false)
}

function onBackdrop(e: MouseEvent): void {
  if (e.target === e.currentTarget) close()
}

function submit(): void {
  const normalized = normalizeDraft(model)
  const nextErrors = validateDraft(normalized)

  Object.keys(errors).forEach((k) => {
    delete (errors as Record<string, unknown>)[k]
  })
  Object.assign(errors, nextErrors)

  if (hasErrors(nextErrors)) return

  emit('submit', normalized)
  close()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="overlay" @click="onBackdrop">
      <div class="modal" role="dialog" aria-modal="true" :aria-label="title">
        <div class="header">
          <div class="title">{{ title }}</div>
          <button class="iconBtn" type="button" @click="close">✕</button>
        </div>

        <form class="form" @submit.prevent="submit">
          <label class="field">
            <span class="label">Имя</span>
            <input v-model="model.firstName" class="input" type="text" autocomplete="given-name" />
            <span v-if="errors.firstName" class="error">{{ errors.firstName }}</span>
          </label>

          <label class="field">
            <span class="label">Фамилия</span>
            <input v-model="model.lastName" class="input" type="text" autocomplete="family-name" />
            <span v-if="errors.lastName" class="error">{{ errors.lastName }}</span>
          </label>

          <div class="row">
            <label class="field">
              <span class="label">Стаж (лет)</span>
              <input v-model.number="model.experienceYears" class="input" type="number" min="0" step="1" />
              <span v-if="errors.experienceYears" class="error">{{ errors.experienceYears }}</span>
            </label>

            <label class="field">
              <span class="label">Возраст</span>
              <input v-model.number="model.age" class="input" type="number" min="14" step="1" />
              <span v-if="errors.age" class="error">{{ errors.age }}</span>
            </label>
          </div>

          <label class="field">
            <span class="label">Адрес</span>
            <input v-model="model.address" class="input" type="text" autocomplete="street-address" />
            <span v-if="errors.address" class="error">{{ errors.address }}</span>
          </label>

          <div class="actions">
            <button class="btn" type="button" @click="close">Отмена</button>
            <button class="btn primary" type="submit" :disabled="!canSubmit">Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: grid;
  place-items: center;
  padding: 20px;
  z-index: 50;
}

.modal {
  width: min(640px, 100%);
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border);
}

.title {
  font-weight: 600;
}

.iconBtn {
  border: 1px solid var(--color-border);
  background: transparent;
  color: inherit;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  cursor: pointer;
}

.form {
  padding: 16px;
  display: grid;
  gap: 14px;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.field {
  display: grid;
  gap: 6px;
}

.label {
  font-size: 13px;
  opacity: 0.8;
}

.input {
  height: 38px;
  padding: 0 10px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  color: inherit;
  outline: none;
}

.input:focus {
  border-color: var(--color-border-hover);
}

.error {
  color: #d13b3b;
  font-size: 12px;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 4px;
}

.btn {
  height: 38px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.btn.primary {
  background: hsla(160, 100%, 37%, 1);
  border-color: hsla(160, 100%, 37%, 1);
  color: #fff;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 520px) {
  .row {
    grid-template-columns: 1fr;
  }
}
</style>
