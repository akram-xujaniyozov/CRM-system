/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import ReactDOM from 'react-dom/client'
import { QueryProvider } from '@/app/providers'
import { AppRouter } from '@/app/router'
import './index.css'

ReactDOM.createRoot(document.getElementById('root') as HTMLDivElement).render(
  <QueryProvider>
    <AppRouter />
  </QueryProvider>
)
