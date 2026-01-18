import { useState } from "react";
import Header from "./components/Header";
import {  Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import ProjectsDetail from "./pages/ProjectsDetail";

function App() {
  return (
    <>
      <Header />
    
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="projects/:id" element={<ProjectsDetail/>}/>
          <Route path="*" element={<NotFound/>} />
        </Routes>
        <Footer/>
 
    </>
  );
}

export default App;
