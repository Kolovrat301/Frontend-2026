import type { Presentation } from '../types/presentation.js'
import type { Slide } from '../types/slide.js'
import { generateId } from './presentation.js'

function addSlide(presentation: Presentation, slideName?: string): Presentation {
  const newSlide: Slide = {
    id: generateId(),
    name: slideName || `Слайд ${presentation.slides.length + 1}`,
    background: { type: 'none' },
    objects: [],
  }

  return {
    ...presentation,
    slides: [...presentation.slides, newSlide],
  }
}

function removeSlides(presentation: Presentation, slideIds: string[]): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.filter(slide => !slideIds.includes(slide.id)),
  }
}

function moveSlide(
  presentation: Presentation,
  slideId: string,
  newIndex: number,
): Presentation {
  const { slides } = presentation
  const currentIndex = slides.findIndex(slide => slide.id === slideId)

  if (
    currentIndex === -1 ||
    !Number.isInteger(newIndex) ||
    newIndex < 0 ||
    newIndex >= slides.length ||
    currentIndex === newIndex
  ) {
    return presentation
  }

  const reorderedSlides = [...slides]
  const [movedSlide] = reorderedSlides.splice(currentIndex, 1)
  reorderedSlides.splice(newIndex, 0, movedSlide)

  return { ...presentation, slides: reorderedSlides }
}

function duplicateSlide(presentation: Presentation, slideId: string): Presentation {
  const { slides } = presentation
  const index = slides.findIndex(slide => slide.id === slideId)

  if (index === -1) {
    return presentation
  }

  const original = slides[index]
  const copy: Slide = {
    ...structuredClone(original),
    id: generateId(),
    objects: original.objects.map(object => ({
      ...object,
      id: generateId(),
    })),
  }

  return {
    ...presentation,
    slides: [...slides.slice(0, index + 1), copy, ...slides.slice(index + 1)],
  }
}

function setSlideBackgroundColor(slide: Slide, color: string): Slide {
  return {
    ...slide,
    background: { type: 'color', color },
  }
}

function setSlideBackgroundImage(slide: Slide, imageUrl: string): Slide {
  return {
    ...slide,
    background: { type: 'image', imageUrl },
  }
}

function setSlideBackgroundGradient(
  slide: Slide,
  colors: string[],
  angle: number = 0,
): Slide {
  return {
    ...slide,
    background: { type: 'gradient', colors: [...colors], angle },
  }
}

function clearSlideBackground(slide: Slide): Slide {
  return { ...slide, background: { type: 'none' } }
}

export {
  addSlide,
  removeSlides,
  moveSlide,
  duplicateSlide,
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground,
}
