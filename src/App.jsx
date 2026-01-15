import React from 'react';
import Layout from './Layout';
import './assets/App.css';
import { Routes, Route, useParams } from 'react-router-dom';
import SignIn from './SignIn.jsx';
import Adminpostedit from './Adpostedit.jsx';
function App() {

  const Serviceholder = () => {
    const { product, service_name } = useParams();
    return <Layout hasitem={'services'} isproduct={product} service_name={service_name} />;
  };

  const Blogholder = () => {
    const { blog_name } = useParams();
    return <Layout hasitem={'blog'} blog_name={blog_name ?? ''} />;
  };

  const Servcmpholder = () => {
    const { product } = useParams();
    return <Layout hasitem={'product'} iproduct={product} />;
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout hasitem={'index'} />} />
        <Route path="/about" element={<Layout hasitem={'about'} />} />
        <Route path="/career" element={<Layout hasitem={'career'} />} />
        <Route path="/contact" element={<Layout hasitem={'contact'} />} />
        <Route path="/services/:product/:service_name?" element={<Serviceholder />} />
        <Route path="/blog/:blog_name?" element={<Blogholder />} />{/*here ? is optional */}
        <Route path="/services/:product" element={<Servcmpholder />} />
        <Route path="/admin" element={<SignIn />} />
        <Route path="/addpost" element={<Adminpostedit />} />
      </Routes>
    </>
  )
}
export default App;