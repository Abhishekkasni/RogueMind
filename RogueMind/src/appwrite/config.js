import conf from "../conf/conf";
import { Client, ID, Databases,Storage,Query } from "appwrite";

export class DatabaseService{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.Client.setEndpoint(conf.appwrite_url) // Your API Endpoint
        .setProject(conf.appwrite_projectID); // Your project ID
        this.databases = new Databases(this.Client);
        this.bucket = new Storage(this.Client);
    }

    // Blog Post CRUD operations

    async createBlogPost({title,slug,content,status,featuredImage,userId}){
        try {
            return await this.databases.createDocument(
                conf.appwrite_databaseID,
                conf.appwrite_collectionID,
                slug),{
                    title,
                    content,
                    status,
                    featuredImage,
                    userId
                }
        } catch (error) {
            console.log("Error creating blog post", error);
        }
    }

    async updateBlogPost(slug,{title,content,status,featuredImage}){
        try {
            return await this.databases.updateDocument(
                conf.appwrite_databaseID,
                conf.appwrite_collectionID,
                slug),{
                    title,
                    content,
                    status,
                    featuredImage
                }
        } catch (error) {
            console.log("Error updating blog post", error);
        }
    }

    async deleteBlogPost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwrite_databaseID,
                conf.appwrite_collectionID,
                slug)

                return true;
        } catch (error) {
            console.log("Error deleting blog post", error);
            return false;
        }
    }
    async getBlogPost(slug){
        try {
            await this.databases.getDocument(
                conf.appwrite_databaseID,
                conf.appwrite_collectionID,
                slug)
                return true;
        } catch (error) {
            console.log("Error getting blog post", error);
            return false;
        }
    }
    async getAllActiveBlogPosts(queries = [Query.equal("status","active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwrite_databaseID,
                conf.appwrite_collectionID,
                queries
            ).documents;
            
        } catch (error) {
            console.log("Error getting all active blog posts", error);
            return [];
        }
    }

    // File upload
    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwrite_bucketID,
                ID.unique(),
                file
            );
        } catch (error) {
            console.log("Error uploading file", error);
            return null;
        }
    }
    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwrite_bucketID,
                fileId
            );
            return true;
        } catch (error) {
            console.log("Error deleting file", error);
            return false;
        }
    }
    getFilePreview(fileId){
        return this.bucket.getFilePreview(
            conf.appwrite_bucketID,
            fileId
        );
    }
    
}
const databaseService = new DatabaseService();

export default databaseService;