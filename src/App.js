import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './Header.js';
import Nav from './Nav.js';
import Main from './Main.js';
import Testamonials from './Testamonials.js';
import Chicago from './Chicago.js';
import Footer from './Footer.js';
import Reservation from './Reservation.js';

function Home() {
  return (
    <>
      <Header/>
      <Main/>
      <Testamonials/>
      <Chicago/>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/reservations" element={<Reservation/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;