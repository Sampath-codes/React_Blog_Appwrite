import conf from "../conf/conf";
import {Client,Account,ID} from "appwrite";

export class AuthService{
  
   client = new Client();
   account;
   constructor(){
    this.client
         .setEndpoint(conf.appwriteurl)
         .setProject(conf.appwriteproject);
         this.account = new Account(this.client);
   }
   async createAccount({email,password,name}){
    try{
     const userAccount = await this.account.create(ID.unique(),email,password,name);
     if(userAccount){
        // Return the created account, don't auto-login
       return userAccount;
     }else{
        return userAccount;
     }
    }catch(error){
        throw error;
    }
   }

   async login({email,password}){
    try{
        // First delete any existing sessions
        try{
            await this.account.deleteSessions();
        }catch(e){
            // No sessions to delete, continue
        }
        return await this.account.createEmailPasswordSession(email,password);
    }catch(error){
      throw error
    }
   }

   async getCurrentUser(){
    try {
        return await this.account.get();
    } catch (error) {
        console.log("Error getting user:", error);
        return null;
    }
   }

   async Logout(){
    try {
        return await this.account.deleteSessions();
    } catch (error) {
        console.log("Logout error:: error::",error)
    }
   }


}

const authService = new AuthService();

export default authService;

