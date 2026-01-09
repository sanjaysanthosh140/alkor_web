
import {Routes, Route} from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Courses from "../pages/Courses";
import CourseDetail from "../pages/CourseDetail";
import Blogs from "../pages/Blogs";
import BlogDetail from "../pages/BlogDetail";
import Login from "../pages/Login";
import Privacy from "../pages/Privacy";
import Dashboard from "../admin/Dashboard";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/courses" element={<Courses/>}/>
      <Route path="/coursedetaile/:slug" element={<CourseDetail/>}/>
      <Route path="/blogs" element={<Blogs/>}/>
      <Route path="/blogdetaile/:slug" element={<BlogDetail/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/privacy" element={<Privacy/>}/>
      <Route path="/admin-dashboard" element={<Dashboard/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes>
  );
}
