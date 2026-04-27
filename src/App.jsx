import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BlogPostsPage from "./pages/BlogPostsPage";
import ContactPage from "./pages/ContactPage";
import Login from "./login/Login";
import "./App.css";

import { Routes, Route } from "react-router-dom";
import IndividualPostPage from "./pages/IndividualPostPage";

function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>
        <Route path="/" element={<BlogPostsPage />} />
        <Route path="/post/:id" element={<IndividualPostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;