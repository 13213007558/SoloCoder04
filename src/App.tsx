import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import EventDetail from './pages/EventDetail'
import MyRegistrations from './pages/MyRegistrations'
import Layout from './components/Layout'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event/:id" element={<EventDetail />} />
        <Route path="/my-registrations" element={<MyRegistrations />} />
      </Routes>
    </Layout>
  )
}

export default App
