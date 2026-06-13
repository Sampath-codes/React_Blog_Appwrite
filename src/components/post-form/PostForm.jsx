import React,{useCallback} from 'react'
import { useForm} from 'react-hook-form'
import {Button,Input,Select,RTE} from '../index'
import appwriteService from '../../appwrite/config'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function PostForm({post}) {
    const featuredImage = post?.featured_image || post?.featuredImage
    const {register,handleSubmit,watch,setValue,control,getValues} = useForm({
        defaultValues:{
            title:post?.title||"",
            slug:post?.slug||"",
            content:post?.content||"",
            status:post?.status||"active"
        }
    })
    const navigate=useNavigate()
    const userData=useSelector(state=>state.auth.userData)
    const submit = async(data)=>{
      try{
        console.log("Form submitted with data:", data)
        console.log("User data:", userData)
        
        if(!userData || !userData.id){
          alert("User not logged in properly")
          return
        }
        
        if(post){
          // Edit existing post
          let file = null
          if(data.image && data.image[0]){
            console.log("Uploading new image...")
            file = await appwriteService.uploadFile(data.image[0])
            console.log("Image uploaded:", file)
          if(featuredImage){
            await appwriteService.deleteFile(featuredImage)
            }
          }
          
          const dbPost= await appwriteService.updatePost(post.$id,{
            ...data,
            featuredImage: file ? file.$id : featuredImage,
          })
          console.log("Post updated:", dbPost)
          if(dbPost){
            navigate(`/post/${dbPost.$id}`)
          }
        }else{
          // Create new post
          if(!data.image || !data.image[0]){
            alert("Please select an image")
            return
          }
          
          console.log("Uploading image...")
          const file = await appwriteService.uploadFile(data.image[0])
          console.log("Image uploaded:", file)
          
          if(file){
            const fileId = file.$id
            data.featuredImage = fileId
            
            console.log("Creating post with data:", data)
            try {
              const dbPost = await appwriteService.createPost({
                title: data.title,
                slug: data.slug,
                content: data.content,
                featuredImage: fileId,
                status: data.status,
                userid: userData.id
              })
              console.log("Post created:", dbPost)
              
              if(dbPost){
                alert("Post created successfully!")
                navigate(`/post/${dbPost.$id}`)
              }else{
                alert("Post creation returned no data")
              }
            } catch(createError) {
              console.error("Post creation error:", createError.message)
              alert("Failed to create post: " + createError.message)
            }
          }else{
            alert("Failed to upload image")
          }
        }
      }catch(error){
        console.error("Submit error: ", error)
        alert("Error: " + (error.message || "Unknown error"))
      }
    }
    const slugTransform = useCallback((value)=>{
      if(value&& typeof value==='string'){
        return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g,'-')
        .replace(/\s+/g,'-')
      }
      return ""
    },[])

      React.useEffect(()=>{
        const subscription = watch((value,{name})=>{
          if(name==='title'){
            setValue('slug',slugTransform(value.title),{shouldValidate:true})
          }
        })
        return () => subscription.unsubscribe()
      },[watch,slugTransform,setValue])

  return (
     <form onSubmit={handleSubmit(submit)} className="flex flex-wrap items-start text-left">
            <div className="w-full lg:w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-full lg:w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFileView(featuredImage)}
                            alt={post.title}
                            className="w-full max-h-64 object-cover rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
  )
}

export default PostForm
