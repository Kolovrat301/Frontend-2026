import type { Presentation } from './types/presentation.js'
import { createPresentation } from './functions/presentation.js'
import { addSlide, setSlideBackgroundColor } from './functions/slide.js'
import { addTextObject } from './functions/objects.js'

function createTestPresentation(): Presentation {
  let presentation = createPresentation('Тестовая презентация')

  let slide1 = presentation.slides[0]
  slide1 = setSlideBackgroundColor(slide1, '#f0f0f0')
  slide1 = addTextObject(slide1, 'Добро пожаловать!', 50, 80, 400, 60, 'Arial', 32, '#333333')
  slide1 = addTextObject(slide1, 'Лабораторная работа #2', 50, 160, 400, 40, 'Arial', 20, '#666666')
  presentation = {
    ...presentation,
    slides: [slide1],
  }

  let slide2 = addSlide(presentation, 'Список').slides[1]
  slide2 = setSlideBackgroundColor(slide2, '#ffffff')
  slide2 = addTextObject(slide2, 'Список задач:', 50, 40, 300, 40, 'Arial', 24, '#000000')
  slide2 = addTextObject(slide2, '1. Разработать интерфейс', 50, 110, 300, 30, 'Arial', 18, '#333333')
  slide2 = addTextObject(slide2, '2. Добавить интерактивность', 50, 160, 300, 30, 'Arial', 18, '#333333')
  slide2 = addTextObject(slide2, '3. Выделить общие компоненты', 50, 210, 300, 30, 'Arial', 18, '#333333')
  presentation = {
    ...presentation,
    slides: [...presentation.slides, slide2],
  }

  let slide3 = addSlide(presentation, 'Итоги').slides[2]
  slide3 = setSlideBackgroundColor(slide3, '#e8f5e9')
  slide3 = addTextObject(slide3, 'Итоги работы:', 50, 50, 300, 40, 'Arial', 24, '#2e7d32')
  slide3 = addTextObject(slide3, 'Готово!', 50, 120, 200, 60, 'Arial', 36, '#4caf50')
  presentation = {
    ...presentation,
    slides: [...presentation.slides, slide3],
  }

  return presentation
}

export { createTestPresentation }
