import { dispatch } from '../editor.js'
import { updatePresentationName } from '../functions/presentation.js'
import type { Presentation } from '../types/presentation.js'

type AppProps = {
  presentation: Presentation
}

function App({ presentation }: AppProps) {
  function handleTitleClick(): void {
    dispatch(updatePresentationName, 'New title')
  }

  return (
    <h1>
      <button type="button" onClick={handleTitleClick}>{presentation.name}</button>
    </h1>
  )
}

export { App }
