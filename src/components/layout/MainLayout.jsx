import Header from './Header';
import Home from '../pages/Home';
import Footer from './Footer';
import ContactUs from '../pages/ContactUs';
import FarePage from '../pages/FarePage';

const MainLayout = () => {
  return (
    <div>
      <Header />
      <Home />
      <FarePage />
      <ContactUs />
      <Footer />
    </div>
  )
}

export default MainLayout