import { Routes, Route, BrowserRouter } from 'react-router'
import { HomePage } from './pages/HomePage/HomePage'
import { SigninPage } from './pages/SigninPage/SigninPage'
import { ErrorPage } from './pages/Error/ErrorPage'
import './App.css'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="signin" element={<SigninPage />}/>
        <Route path='*' element={<ErrorPage />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
