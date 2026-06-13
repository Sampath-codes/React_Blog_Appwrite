import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, content, featured_image, featuredImage}) {
  const imageId = featured_image || featuredImage
  const excerpt = content
    ? content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120)
    : ""

  return (
    <Link to={`/post/${$id}`} >
       <div className='w-full h-full bg-gray-100 rounded-xl p-4 text-left'>
        <div className='w-full h-44 mb-4 overflow-hidden rounded-xl bg-gray-200'>
            {imageId && (
              <img src={appwriteService.getFileView(imageId)} alt={title} className='w-full h-full object-cover'/>
            )}
        </div>
        <h2 className='text-lg font-bold leading-tight mb-2'>{title}</h2>
        {excerpt && (
          <p className='text-sm text-gray-600 leading-6'>
            {excerpt}{content.length > 120 ? "..." : ""}
          </p>
        )}
       </div>
    </Link>
  )
}

export default PostCard
