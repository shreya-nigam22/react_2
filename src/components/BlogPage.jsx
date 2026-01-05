import React, { useContext, useEffect, useState } from 'react'
import Header from './Header'
import { useNavigation,useLocation, useNavigate } from 'react-router-dom'
import { baseUrl } from '../baseUrl';
import Blogdetails from './Blogdetails';
import { AppContext } from '../context/AppContext';


const BlogPage = () => {
    const { loading, setLoading } = useContext(AppContext);
    const [blog,setBlog]=useState(null);
    const[relatedBlogs,setRelatedBlog]=useState([]);
    const navigate=useNavigate();
    const location=useLocation();
    const blogId=location.pathname.split('/').at(-1);

    async function fetchPage() {
        setLoading(true);
        const url=`${baseUrl}?blogId=${blogId}`
        try{
            const result=await fetch(url);
            const data= await result.json();
            console.log(data);
            setBlog(data.blog);
            setRelatedBlog(data.relatedBlogs)}
        
        catch(error){
            alert("something went wrong!!");
            setBlog(null);
            setRelatedBlog([]);
        } 
        finally{
            setLoading(false);
        }  
        
    }

    useEffect(() => {
        if(blogId){
            fetchPage();
        }
     
    }, [location.pathname]);


  return (
    <div>
      <Header/>
      <div>
        <button id='back_but' onClick={()=>navigate(-1)}>
            Back
        </button>
    </div>
    {
        loading ?
        (<div>
            <p>loading...</p>
        </div> ) :
        ( blog ? 
        (
           relatedBlogs.map((post) => (
             <div key={post.id}>
               <Blogdetails post={post} />
             </div>
            )))
        : (
            <p id='warn'>No related blogs found.</p>
        )
    )
    }
      
    </div>
  )
}

export default BlogPage
