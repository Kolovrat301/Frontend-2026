import type { ImageObject, TextObject } from '../types/objects.js'
import type { Slide } from '../types/slide.js'
import { generateId } from './presentation.js'

function addTextObject(
  slide: Slide,
  content: string,
  x: number,
  y: number,
  width: number,
  height: number,
  fontFamily: string,
  fontSize: number,
  fontColor: string,
): Slide {
  const textObject: TextObject = {
    id: generateId(),
    type: 'text',
    content,
    x,
    y,
    width,
    height,
    fontFamily,
    fontSize,
    fontColor,
  }

  return { ...slide, objects: [...slide.objects, textObject] }
}

function addImageObject(
  slide: Slide,
  imageUrl: string,
  x: number,
  y: number,
  width: number,
  height: number,
): Slide {
  const imageObject: ImageObject = {
    id: generateId(),
    type: 'image',
    imageUrl,
    x,
    y,
    width,
    height,
  }

  return { ...slide, objects: [...slide.objects, imageObject] }
}

function removeObject(slide: Slide, objectId: string): Slide {
  const objects = slide.objects.filter(object => object.id !== objectId)

  return { ...slide, objects }
}

function moveObject(
  slide: Slide,
  objectId: string,
  newX: number,
  newY: number,
): Slide {
  const objects = slide.objects.map(object =>
    object.id === objectId ? { ...object, x: newX, y: newY } : object,
  )

  return { ...slide, objects }
}

function resizeObject(
  slide: Slide,
  objectId: string,
  newWidth: number,
  newHeight: number,
): Slide {
  const objects = slide.objects.map(object =>
    object.id === objectId
      ? { ...object, width: newWidth, height: newHeight }
      : object,
  )

  return { ...slide, objects }
}

function updateTextObjectStyle(
  slide: Slide,
  objectId: string,
  fontFamily: string,
  fontSize: number,
  fontColor: string,
): Slide {
  const objects = slide.objects.map(object =>
    object.id === objectId && object.type === 'text'
      ? { ...object, fontFamily, fontSize, fontColor }
      : object,
  )

  return { ...slide, objects }
}

export {
  addTextObject,
  addImageObject,
  removeObject,
  moveObject,
  resizeObject,
  updateTextObjectStyle,
}
