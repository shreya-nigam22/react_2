import React, { useContext} from 'react'
import { AppContext } from '../context/AppContext'
import Spinner from './Spinner';
import './Blogs.css'
import Blogdetails from './Blogdetails';

const Blogs = () => {

  const {posts,loading}=useContext(AppContext);
  return (
    <div className='blog_box'>
      {
        loading ? (<Spinner/>) : (
          posts.length===0 ?
          (
            <p>
              no posts found!
            </p>
          ) : 
          (
            posts.map((post)=>
            (
              <Blogdetails key={post.id} post={post}/>
            )
          )
          )
        )
      }
    </div>
  )
}

export default Blogs
