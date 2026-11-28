import { createRoot } from 'react-dom/client'
import { App } from './components/App.js'
import { createTestPresentation } from './data.js'
import { addEditorChangeHandler, getState, setInitialState } from './editor.js'

const initialData = createTestPresentation()
setInitialState(initialData)

if (typeof document !== 'undefined') {
  const root = createRoot(document.getElementById('root')!)

  function renderApp(): void {
    const presentation = getState()
    if (presentation) {
      root.render(<App presentation={presentation} />)
    }
  }

  renderApp()
  addEditorChangeHandler(renderApp)
}

export type { Presentation } from './types/presentation.js'
export type { Background, Slide } from './types/slide.js'
export type { ImageObject, SlideObject, TextObject } from './types/objects.js'

export {
  createPresentation,
  updatePresentationName,
  savePresentation,
  loadPresentation,
} from './functions/presentation.js'

export {
  addSlide,
  removeSlides,
  moveSlide,
  duplicateSlide,
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground,
} from './functions/slide.js'

export {
  addTextObject,
  addImageObject,
  removeObject,
  moveObject,
  resizeObject,
  updateTextObjectStyle,
} from './functions/objects.js'
