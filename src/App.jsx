
import './App.css'
import Header from './components/header/Header'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HeroSection from './components/heroSection/HeroSection'
import Second from './pages/second/Second'
import Third from './pages/second/third/Third'
import Footer from './components/footer/Footer'

function App() {
  

  return (
    <BrowserRouter>
      <Header></Header>
    <HeroSection></HeroSection>
    <Second></Second>
    <Third></Third>
    <Footer></Footer>
    </BrowserRouter>
  )
}

export default App
