import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import DiscoverInitiatives from './components/DiscoverInitiatives';
import FundedGrants from './components/FundedGrants';
import ProgramExpenses from './components/ProgramExpenses';
import Blog from './components/Blog';
import FAQSection from './components/FAQSection';
import GrantApplicationForm from './components/GrantApplicationForm';

function App() {
  return (
<>
 <Router>
<Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/discover" element={<DiscoverInitiatives />} />
        <Route path="/funded" element={<FundedGrants/>}/>
        <Route path="/expenses" element={<ProgramExpenses/>}/>
        <Route path="/blog" element={<Blog/>}/>
        <Route path="/faq" element={<FAQSection/>}/>
        <Route path="/application" element={<GrantApplicationForm/>}/>
      </Routes>
      <Footer/>
    </Router>
</>
    
   
  );
}

export default App;