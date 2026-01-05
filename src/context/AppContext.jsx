import { createContext, useState } from "react";
import { baseUrl } from "../baseUrl";
import { useNavigate } from "react-router-dom";

export const AppContext=createContext();

export default function AppContextProvider({children}){
    const[loading,setLoading]=useState(false);
    const[pages,setPages]=useState(1);
    const[totalPages,setTotalPages]=useState(1);
    const[posts,setPosts]=useState([]);
    const navigate=useNavigate();


    async function fetchBlogs(page=1,tag=null,category){
        setLoading(true);
        let url=`${baseUrl}?page=${page}`;
        if(tag){
            url+=`&tag=${tag}`
        }
        if(category){
            url+=`&category=${category}`
        }
        try{
          let response=await fetch(url);
          let data=await response.json();
          console.log(data);
          setPages(data.page);
          setPosts(data.posts);
          setTotalPages(data.totalPages);
        }
        catch(error){
            alert("something went wrong!!");
            setPages(1);
            setPosts([]);
            setTotalPages(1);
        }
        setLoading(false);
    }

    function changePageHandle(page){
        navigate({search:`?page=${page}`})
        setPages(page);
    }


    const value={
        loading,
        setLoading,
        pages,
        setPages,
        totalPages,
        setTotalPages,
        posts,
        setPosts,
        fetchBlogs,
        changePageHandle
    }

    return(
    <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
    );
}



