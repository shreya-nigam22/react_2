import React from 'react'
import { NavLink } from 'react-router-dom'
import Spinner from './Spinner'

const Blogdetails = ({post}) => {
  if(!post){
    return(<Spinner/>)
  }
  return (
    <div>
      <NavLink to={`/blog/${post.id}`}>
        {post.title}
      </NavLink>
      <p>
        By
        <span>{post.author}</span>
        On {" "}
        <NavLink to={`/categories/${post.category.replaceAll(" ","-")}`}>
          <span>{post.category}</span>
        </NavLink>
      </p>
      <p>Posted On {post.date}</p>
      <p>{post.content}</p>
      <div>
        {post.tag?.map((tag,index)=>(
          <NavLink key={index} to={`/tags/${tag.replaceAll(" ","-")}`}>
            <span>{`#${tag}`}</span>
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default Blogdetails
