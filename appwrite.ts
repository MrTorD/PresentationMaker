const VITE_APPWRITE_PROJECT_ID = "6928caa1002d22c1906d";
const VITE_APPWRITE_ENDPOINT = "https://fra.cloud.appwrite.io/v1";

import { Client, Account, Databases, ID } from "appwrite";

const client = new Client()
  .setEndpoint(VITE_APPWRITE_ENDPOINT)
  .setProject(VITE_APPWRITE_PROJECT_ID);

const account = new Account(client);
const databases = new Databases(client);

export { client, account, databases, ID };
