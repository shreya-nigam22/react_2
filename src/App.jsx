import { useContext, useEffect } from 'react'
import './App.css'
import { AppContext } from './context/AppContext'
import { Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import HomePage from './components/HomePage'
import TagPage from './components/TagPage'
import CategoryPage from './components/CategoryPage'
import BlogPage from './components/BlogPage'

function App() {

  const[searchParams,setSearchParams]=useSearchParams();
  const location=useLocation();
  
  const {fetchBlogs}=useContext(AppContext);

  useEffect(() => {
   const page=searchParams.get("page") ?? 1;

   if(location.pathname.includes("tags")){
     const tag = location.pathname.split("/").at(-1).replaceAll('-',' ');
     fetchBlogs(Number(page),tag);
   }

   else if(location.pathname.includes('categories')){
    const category = location.pathname.split('/').at(-1).replaceAll('-',' ');
    fetchBlogs(Number(page),category);
   }

   else{
    fetchBlogs(Number(page));
   }

}, [location.pathname,location.search]);


  return (
    <Routes>
      <Route path='/' element={<HomePage/>}/>,
      <Route path='/tags/:tag' element={<TagPage/>}/>,
      <Route path='/categories/:category' element={<CategoryPage/>}/>,
      <Route path='/blog/:blogId' element={<BlogPage/>}/>
    </Routes>
  )
}

export default App
