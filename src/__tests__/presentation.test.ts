import { expect, test } from 'vitest'
import {
  createPresentation,
  updatePresentationName,
  savePresentation,
  loadPresentation,
} from '../index.js'

test('переименование сохраняет исходную презентацию', () => {
  const original = createPresentation('Старое название')
  const updated = updatePresentationName(original, 'Новое название')

  expect(updated.name).toBe('Новое название')
  expect(original.name).toBe('Старое название')
  expect(updated).not.toBe(original)
})
test('новая презентация содержит один пустой слайд', () => {
  const presentation = createPresentation('Моя презентация')

  expect(presentation.name).toBe('Моя презентация')
  expect(presentation.slides).toHaveLength(1)
  expect(presentation.slides[0].objects).toEqual([])
  expect(presentation.slides[0].background).toEqual({ type: 'none' })
})

test('сохранение и загрузка сохраняют данные презентации', () => {
  const original = createPresentation('Моя презентация')
  const snapshot = structuredClone(original)

  const json = savePresentation(original)
  const restored = loadPresentation(json)

  expect(typeof json).toBe('string')
  expect(restored).toEqual(snapshot)
  expect(original).toEqual(snapshot)
})
