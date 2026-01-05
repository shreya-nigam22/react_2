import React from 'react'
import Header from './Header'
import { useLocation, useNavigate, useNavigation } from 'react-router-dom'
import Blogs from './Blogs';
import Footer from './Footer';

const TagPage = () => {

    const navigate=useNavigate();
    const location=useLocation();
    const tag=location.pathname.split('/').at(-1);
  return (
    <div>
      <Header/>
      <div>
        <button id='back_but' onClick={()=>navigate(-1)}>
            Back
        </button>
        <p>
            Blogs Tagged <span>#{tag}</span>
        </p>
      </div>
      <Blogs/>
      <Footer/>
    </div>
  )
}

export default TagPage
