import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />
      <CustomCursor />
      <AppRoutes />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
