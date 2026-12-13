import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Layout from './components/layout/Layout'
import SubscribeModal from './components/subscription/SubscribeModal'
import AnimatedRoutes from './components/layout/AnimatedRoutes'
import { useSubscription } from './hooks/useSubscription'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)

  // Always call hooks at the top level — never conditionally
  useSubscription()

  return (
    <BrowserRouter>
      <Layout onSubscribeClick={() => setModalOpen(true)}>
        <AnimatedRoutes />
      </Layout>

      <SubscribeModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </BrowserRouter>
  )
}
