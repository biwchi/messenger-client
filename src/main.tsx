import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { appContainer } from './app/di/container'
import { router } from './app/router'
import { DiProvider } from './shared/lib/di'

createRoot(document.getElementById('root')!).render(
  <DiProvider container={appContainer}>
    <RouterProvider router={router} />
  </DiProvider>,
)
