
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Products from './components/Products.tsx'
import Product from './components/Product.tsx'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/products',
    element: <Products />,
  },
  {
        path: '/products/:productId',
        element: <Product />,
    },
])



const queryClient = new QueryClient(
  {
    defaultOptions:{
      queries:{
        staleTime: 10000,
      }
    }
  }
)
createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
       <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
)
