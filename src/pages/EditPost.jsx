import React from 'react'
import { useEffect,useState } from 'react'
import { Container,PostForm } from '../components'
import appwriteService from '../appwrite/config'
import { useNavigate,useParams } from 'react-router-dom'
function EditPost() {
    const [post,setPost]=useState(null)
    const [loading,setLoading]=useState(true)
    const {slug}=useParams()
    const navigate=useNavigate()

   useEffect(()=>{
    if(slug){
        appwriteService.getPost(slug).then((post)=>{
          if(post){
            setPost(post)
          }else{
            navigate('/')
          }
        }).catch(()=>navigate('/')).finally(()=>setLoading(false))
    }else{
      navigate('/')
    }
   },[slug,navigate])

  if(loading){
    return (
      <div className='py-8 text-center'>
        <Container>
          <h1 className='text-2xl font-bold'>Loading post...</h1>
        </Container>
      </div>
    )
  }

  return (
     post?(
      <div className='py-8'>
        <Container>
          <PostForm key={post.$id} post={post}/>
        </Container>
      </div>
     ):null
  )
}

export default EditPost
