import ReactDOM from 'react-dom/client'

import { QueryProvider, TooltipProvider } from '@/app/providers/'
import { AppRouter } from '@/app/router'
import './index.css'

ReactDOM.createRoot(document.getElementById('root') as HTMLDivElement).render(
  <QueryProvider>
    <TooltipProvider>
      <AppRouter />
    </TooltipProvider>
  </QueryProvider>,
)
