import { expect, test } from 'vitest'
import {
  addImageObject,
  addTextObject,
  createPresentation,
  moveObject,
  removeObject,
  resizeObject,
  updateTextObjectStyle,
} from '../index.js'

function createEmptySlide() {
  return createPresentation('Моя презентация').slides[0]
}

function createSlideWithText() {
  return addTextObject(createEmptySlide(), 'Заголовок', 10, 20, 300, 50, 'Arial', 24, '#000000')
}

test('добавляет текст с заданными полями', () => {
  const original = createEmptySlide()
  const snapshot = structuredClone(original)

  const updated = addTextObject(original, 'Заголовок', 10, 20, 300, 50, 'Arial', 24, '#000000')

  expect(updated.objects).toHaveLength(1)
  expect(updated.objects[0]).toEqual({
    id: expect.any(String),
    type: 'text',
    content: 'Заголовок',
    x: 10,
    y: 20,
    width: 300,
    height: 50,
    fontFamily: 'Arial',
    fontSize: 24,
    fontColor: '#000000',
  })
  expect(original).toEqual(snapshot)
})

test('добавляет изображение после уже существующего объекта', () => {
  const original = createSlideWithText()
  const snapshot = structuredClone(original)

  const updated = addImageObject(original, '/photo.png', 30, 40, 200, 100)

  expect(updated.objects).toEqual([
    snapshot.objects[0],
    {
      id: expect.any(String),
      type: 'image',
      imageUrl: '/photo.png',
      x: 30,
      y: 40,
      width: 200,
      height: 100,
    },
  ])
  expect(original).toEqual(snapshot)
})

test('удаляет только объект с указанным ID', () => {
  const original = addImageObject(createSlideWithText(), '/photo.png', 0, 0, 200, 100)
  const snapshot = structuredClone(original)
  const [text, image] = snapshot.objects

  const updated = removeObject(original, text.id)

  expect(updated.objects).toEqual([image])
  expect(original).toEqual(snapshot)
})

test('меняет координаты объекта', () => {
  const original = createSlideWithText()
  const snapshot = structuredClone(original)
  const text = snapshot.objects[0]

  const updated = moveObject(original, text.id, 100, 150)

  expect(updated.objects).toEqual([{ ...text, x: 100, y: 150 }])
  expect(original).toEqual(snapshot)
})

test('меняет размеры объекта', () => {
  const original = createSlideWithText()
  const snapshot = structuredClone(original)
  const text = snapshot.objects[0]

  const updated = resizeObject(original, text.id, 400, 80)

  expect(updated.objects).toEqual([{ ...text, width: 400, height: 80 }])
  expect(original).toEqual(snapshot)
})

test('меняет стиль текста и сохраняет поля изображения', () => {
  const original = addImageObject(createSlideWithText(), '/photo.png', 0, 0, 200, 100)
  const snapshot = structuredClone(original)
  const [text, image] = snapshot.objects

  const updated = updateTextObjectStyle(original, text.id, 'Verdana', 32, '#ff0000')

  expect(updated.objects).toEqual([
    { ...text, fontFamily: 'Verdana', fontSize: 32, fontColor: '#ff0000' },
    image,
  ])
  expect(original).toEqual(snapshot)
})
