// import conf from '../conf/conf'
// import { Client, Account, ID } from "appwrite";

// export class AuthService{
//     client = new Client();
//     account;
//     constructor(){
//         this.client
//         .setEndpoint(conf.appwriteUrl)
//         .setProject(conf.appwriteProjectId)
//         this.account =new Account(this.client)
//     }

//     //create account
//     async signUp ({userId,email,password,}){
//         try {
//             const userAccount = await this.account.create(ID.unique(), email, password, name);
//             if(userAccount){
//                 //login call
//                 return this.login()
//             }
//             else{
//                 return userAccount
//             }
//         } catch (error) {
//             console.log("appwrite :: signup :: error", error);
//             throw error;
//         }
//     }

//     //login 
//     async login ({email,password}){
//         try {
//             return await this.account.createEmailPasswordSession(email,password)
//         } catch (error) {
//             console.log("appwrite :: Login :: error", error);
//             throw error;
//         }
//     }

//     //lgout
//     async logout(){
//         try {
//             await this.account.deleteSessions()
//         } catch (error) {
//             console.log("appwrite :: Logout :: error", error);
//         }
//     }

//     //getcurrent user
//     async getCurrentUser(){
//         try {
//             return await this.account.get();
//         } catch (error) {
//               console.log("appwrite :: getcurrentUser :: error", error);
//         }
//     }
// }

// const authservice = new AuthService();

// export default authservice;






import conf from '../conf/conf.js';
import { Client, Account, ID } from "appwrite";


export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
            
    }

    async signup({email, password, name}) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                // call another method
                return this.login({email, password});
            } else {
               return  userAccount;
            }
        } catch (error) {
            throw error;
        }
    }

    async login({email, password}) {
        try {
            return await this.account.createEmailPasswordSession(email, password);
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite serive :: getCurrentUser :: error", error);
        }

        return null;
    }

    async logout() {

        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite serive :: logout :: error", error);
        }
    }
}

const authService = new AuthService();

export default authService

