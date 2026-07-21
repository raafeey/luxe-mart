import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import router from './router'

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: 'white',
            color: '#0F172A',
            border: '1px solid #E2E8F0',
            boxShadow: '0 10px 30px -10px rgba(15,23,42,0.15)',
            borderRadius: '14px',
            fontSize: '14px',
          },
        }}
      />
    </>
  )
}
