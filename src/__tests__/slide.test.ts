import { expect, test } from 'vitest'
import { addSlide, createPresentation, moveSlide, removeSlides, duplicateSlide, setSlideBackgroundColor, setSlideBackgroundImage, setSlideBackgroundGradient, clearSlideBackground, addTextObject } from '../index.js'

test('добавление слайда сохраняет исходную презентацию', () => {
  const original = createPresentation('Моя презентация')
  const snapshot = structuredClone(original)
  const updated = addSlide(original)

  expect(updated.slides).toHaveLength(2)
  expect(updated.slides[1].name).toBe('Слайд 2')
  expect(original).toEqual(snapshot)
})
test('удаляет слайд с указанным ID', () => {
  const original = addSlide(createPresentation('Моя презентация'))
  const snapshot = structuredClone(original)
  const [firstSlide, secondSlide] = original.slides

  const updated = removeSlides(original, [firstSlide.id])

  expect(updated.slides.map(slide => slide.id)).toEqual([secondSlide.id])
  expect(original).toEqual(snapshot)
})

test('можно удалить несколько слайдов, сохранив остальные', () => {
  const original = addSlide(addSlide(createPresentation('Моя презентация')))
  const snapshot = structuredClone(original)
  const [firstSlide, secondSlide, thirdSlide] = original.slides

  const updated = removeSlides(original, [firstSlide.id, secondSlide.id])

  expect(updated.slides).toEqual([thirdSlide])
  expect(original).toEqual(snapshot)
})
test.each([
  ['в начало', 2, 0, [2, 0, 1]],
  ['в середину', 0, 1, [1, 0, 2]],
  ['в конец', 0, 2, [1, 2, 0]],
] as const)('перемещение слайда %s', (_label, from, to, expectedOrder) => {
  const original = addSlide(addSlide(createPresentation('Моя презентация')))
  const snapshot = structuredClone(original)
  const ids = original.slides.map(slide => slide.id)
  const updated = moveSlide(original, ids[from], to)

  expect(updated.slides.map(slide => slide.id)).toEqual(
    expectedOrder.map(index => ids[index]),
  )
  expect(original).toEqual(snapshot)
})

test('копия слайда вставляется после оригинала и получает новый ID', () => {
  const original = addSlide(createPresentation('Моя презентация'))
  const snapshot = structuredClone(original)
  const [firstSlide, secondSlide] = original.slides

  const updated = duplicateSlide(original, firstSlide.id)
  const copy = updated.slides[1]

  expect(updated.slides).toHaveLength(3)
  expect(updated.slides[0]).toEqual(firstSlide)
  expect(copy.id).not.toBe(firstSlide.id)
  expect(copy).toEqual({ ...firstSlide, id: copy.id })
  expect(updated.slides[2]).toEqual(secondSlide)
  expect(original).toEqual(snapshot)
})

test('однотонный фон сохраняет указанный цвет', () => {
  const original = createPresentation('Доклад').slides[0]
  const snapshot = structuredClone(original)

  const updated = setSlideBackgroundColor(original, '#ffffff')

  expect(updated.background).toEqual({ type: 'color', color: '#ffffff' })
  expect(original).toEqual(snapshot)
})

test('фоновое изображение сохраняет адрес в src', () => {
  const original = createPresentation('Доклад').slides[0]
  const snapshot = structuredClone(original)

  const updated = setSlideBackgroundImage(original, '/background.png')

  expect(updated.background).toEqual({ type: 'image', imageUrl: '/background.png' })
  expect(original).toEqual(snapshot)
})

test('градиент получает угол по умолчанию и копирует массив цветов', () => {
  const original = createPresentation('Доклад').slides[0]
  const snapshot = structuredClone(original)
  const colors = ['#ffffff', '#000000']

  const updated = setSlideBackgroundGradient(original, colors)
  expect(colors).toEqual(['#ffffff', '#000000'])
  colors[0] = '#ff0000'

  expect(updated.background).toEqual({
    type: 'gradient',
    colors: ['#ffffff', '#000000'],
    angle: 0,
  })
  expect(original).toEqual(snapshot)
})

test('сброс фона возвращает слайд с пустым фоном', () => {
  const slide = createPresentation('Доклад').slides[0]
  const original = setSlideBackgroundColor(slide, '#ffffff')
  const snapshot = structuredClone(original)

  const updated = clearSlideBackground(original)

  expect(updated).toEqual({ ...snapshot, background: { type: 'none' } })
  expect(original).toEqual(snapshot)
})

test('при копировании слайда его надпись получает новый ID', () => {
  const presentation = createPresentation('Моя презентация')
  const slide = addTextObject(presentation.slides[0], 'Заголовок', 10, 20, 300, 50, 'Arial', 24, '#000000')
  const original = { ...presentation, slides: [slide] }
  const snapshot = structuredClone(original)
  const originalText = snapshot.slides[0].objects[0]

  const updated = duplicateSlide(original, slide.id)
  const copiedText = updated.slides[1].objects[0]

  expect(copiedText.id).not.toBe(originalText.id)
  expect(copiedText).toEqual({ ...originalText, id: copiedText.id })
  expect(original).toEqual(snapshot)
})
