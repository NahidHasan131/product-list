import { createBrowserRouter } from 'react-router-dom'
import Layout from './Layout.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import EditProductPage from './pages/EditProductPage.jsx'
import ViewProductPage from './pages/ViewProductPage.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <ProductsPage /> },
      { path: 'products/:id/edit', element: <EditProductPage /> },
      { path: 'products/:id', element: <ViewProductPage /> },
    ],
  },
])
