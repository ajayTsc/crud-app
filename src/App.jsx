import React from 'react'
import {useState,useEffect} from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import AddProduct from './pages/AddProduct';
import ProductDetails from './pages/ProductDetails';
import EditProduct from './pages/EditProduct';
import PageNot from './pages/PageNot';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  const [isAuth,setIsAuth ]=useState(()=>{
    const getuser=localStorage.getItem("isAuth");
    return getuser==="true"; 
  })
  useEffect(()=>{
    localStorage.setItem("isAuth",isAuth ?"true":"false");
  },[isAuth])
  return (
<BrowserRouter>
<Navbar isAuth={isAuth} setIsAuth={setIsAuth}/>
<Routes>
  <Route path="/" element={<Login setIsAuth={setIsAuth}/>}/>
  <Route path="/products" element={
    <ProtectedRoute isAuth={isAuth}>
    <ProductList/>
    </ProtectedRoute>
    }/>
 
  <Route path="/addproduct" element={
    <ProtectedRoute isAuth={isAuth}>
    <AddProduct/>
    </ProtectedRoute>
    }/>
  <Route path="/product/:id" element={
    <ProtectedRoute isAuth={isAuth}>
    <ProductDetails/>
    </ProtectedRoute>
    }/>
  <Route path="/add-product" element={
     <ProtectedRoute isAuth={isAuth}>
    <AddProduct/>
    </ProtectedRoute>
    }/>
  <Route path="/edit-product/:id" element={
     <ProtectedRoute isAuth={isAuth}>
    <EditProduct/>
    </ProtectedRoute>
    }/>
  <Route path="*" element={<PageNot/>}/>
</Routes>
</BrowserRouter>
  )
}

export default App