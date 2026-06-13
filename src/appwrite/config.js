import conf from "../conf/conf";
import {Client,ID,Databases,Storage,Query,Permission,Role} from "appwrite";

export class Service {
 client = new Client();
 databases;
 bucket;

 constructor(){
    this.client
        .setEndpoint(conf.appwriteurl)
        .setProject(conf.appwriteproject);

 this.databases = new Databases(this.client);
 this.bucket = new Storage(this.client);
 }
    async createPost({title,slug,content,featuredImage,status,userid}){
       try {
        return await this.databases.createDocument(conf.appwritedatabase,conf.appwritetable,slug,{
            title,
            content,
            featured_image: featuredImage,
            status,
            userid,
        })
       } catch (error) {
        console.error("CREATE POST ERROR:", error)
        throw error
       }
    }

    async updatePost(slug ,{title,content,featuredImage,status}){
        try {
          return await this.databases.updateDocument(conf.appwritedatabase, conf.appwritetable,slug,{
            title,
            content,
            featured_image: featuredImage,
            status
          })  
        } catch (error) {
            console.error("UPDATE POST ERROR: ",error);
            throw error;
        }
    }

 async deletePost({slug}){
  try {
    await this.databases.deleteDocument(
        conf.appwritedatabase,
        conf.appwritetable,
        slug
    )
  return true;
  } catch (error) {
    console.log("Delete Error ",error);
    return false;
  }
 }

 async getPost(slug){
   try {
     return await this.databases.getDocument(conf.appwritedatabase,
        conf.appwritetable,
        slug
     )
   } catch (error) {
    console.error("GET POST ERROR:",error);
    throw error;
   }
 }

 async getPosts(queries=[Query.equal("status","active")]){
    try {
        const finalQueries = [
            ...queries,
            Query.orderDesc("$createdAt"),
            Query.limit(100),
        ];
        return await this.databases.listDocuments(conf.appwritedatabase,
            conf.appwritetable,
           finalQueries
        )
    } catch (error) {
        console.error("GET POSTS ERROR:",error);
        throw error;
    }
 }

 // file upload methods....

  async uploadFile(file){
   try {
    return await this.bucket.createFile(conf.appwritebucket,
        ID.unique(),
        file,
        [Permission.read(Role.any())]
    )

   } catch (error) {
    console.error("UPLOAD FILE ERROR: ",error);
    return false;
   }
  }


async deleteFile(fileId){
    try {
        await this.bucket.deleteFile(
            conf.appwritebucket,
            fileId
        )
        return true;
    } catch (error) {
        console.log("Delete File error",error);
     return false;
    }
}

 getFilePreview(fileId){
    return this.bucket.getFilePreview(conf.appwritebucket,fileId)
 }

 getFileView(fileId){
    return this.bucket.getFileView(conf.appwritebucket,fileId)
 }

}

const service = new Service();
export default service
