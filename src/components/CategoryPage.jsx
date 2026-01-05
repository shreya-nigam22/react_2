import React from 'react'
import Header from './Header'
import { useNavigation,useLocation, useNavigate } from 'react-router-dom'
import Blogs from './Blogs';
import Footer from './Footer';

const CategoryPage = () => {

    const navigate=useNavigate();
    const location=useLocation();
    const category=location.pathname.split('/').at(-1);
  return (
    <div>
      <Header/>
      <div>
        <button id='back_but' onClick={()=>navigate(-1)}>
            Back
        </button>
        <p>
            Blogs On <span>{category}</span>
        </p>
      </div>
      <Blogs/>
      <Footer/>
    </div>
  )
}

export default CategoryPage
