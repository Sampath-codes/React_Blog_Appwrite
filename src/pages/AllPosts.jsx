import React from 'react'
import appwriteService from "../appwrite/config"
import { PostCard,Container } from '../components'
import { useState,useEffect} from 'react'

function AllPosts() {
    const [posts,setPosts]=useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState("")
     useEffect(()=>{
         appwriteService.getPosts([]).then((posts)=>{
            if(posts){
                setPosts(posts.documents)
            }
         }).catch((error)=>{
            console.error("All posts error:", error)
            setError(error.message || "Unable to load posts")
         }).finally(()=>{
            setLoading(false)
         })
     },[])

     if(loading){
        return (
            <div className='w-full py-8 text-center'>
                <Container>
                    <h1 className='text-2xl font-bold'>Loading posts...</h1>
                </Container>
            </div>
        )
     }

     if(error){
        return (
            <div className='w-full py-8 text-center'>
                <Container>
                    <h1 className='text-2xl font-bold text-red-600'>{error}</h1>
                </Container>
            </div>
        )
     }

     if(posts.length===0){
        return (
            <div className='w-full py-8 text-center'>
                <Container>
                    <h1 className='text-2xl font-bold'>No posts found</h1>
                </Container>
            </div>
        )
     }

  return (
    <div className='w-full py-8'>
        <Container>
       <div className='flex flex-wrap'>
        {posts.map((post)=>(
            <div key={post.$id} className='p-2 w-full sm:w-1/2 lg:w-1/4'>
                <PostCard {...post}/>
            </div>
        ))}
       </div>
        </Container>
    </div>
  )
}

export default AllPosts
