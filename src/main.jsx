
import { createRoot } from 'react-dom/client';
import Footer from './components/Footer';
import Header from './components/Header';
import Books from  './components/Books'

function App(){
  return(
    <>
    <Header />
    <Books />
    <Footer />
  </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
