import conf from "../conf/conf";

import { Client, Account, ID } from "appwrite";

export class AuthService {
  Client = new Client();
  account;

  constructor() {
    this.Client.setEndpoint(conf.appwrite_url) // Your API Endpoint
      .setProject(conf.appwrite_projectID); // Your project ID
    this.account = new Account(this.Client);
  }

  async createAccount(email, password, name) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );
      if (userAccount) {
        // call login method
        return this.login(email, password);
      } else {
        return userAccount;
      }
    } catch (error) {
      console.log("Error creating account", error);
    }
  }

  async login(email, password) {

    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      console.log("Error logging in", error);
    }
  }

  async currentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.log("No current user", error);
    }
    return null;
  } 

  async logout() {
    try {
      return await this.account.deleteSession("current");
    } catch (error) {
      console.log("Error logging out", error);
    }
  }
}

const authService = new AuthService();

export default authService;
