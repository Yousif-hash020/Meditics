import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from './Components/Hero'
import Team from './Components/pages/Team';
import Service from './Components/pages/Service';
import Contact from './Components/pages/Contact';
import Blogs from './Components/pages/Blogs';
import About from './Components/pages/About';
import ServiceDetail from './Components/pages/ServiceDetail';
import TeamDetail from './Components/pages/TeamDetail';


function App() {
  return (
<>
<Router>
<Routes>
  {/* Home */}
        <Route path="/" element={<Hero />} />

            {/* About */}
        <Route path="/about" element={<About />} />
           {/* Services */}
        <Route path="/service" element={<Service />} />
        <Route path="/services" element={<ServiceDetail />} />
        <Route path="/service/:id" element={<ServiceDetail />} />

        {/* Team */}
        <Route path="/team" element={<Team />} />
        <Route path="/team/:id" element={<TeamDetail />} /> 
        

        {/* Blog */}
        <Route path="/blogs" element={<Blogs />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact/>} />
</Routes>
</Router>

</>
  )
}

export default App