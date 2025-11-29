const VITE_APPWRITE_PROJECT_ID = "6928caa1002d22c1906d";
const VITE_APPWRITE_ENDPOINT = "https://fra.cloud.appwrite.io/v1";
const VITE_APPWRITE_DATABASE_ID = "6929fa9900169306e1ce";
const VITE_APPWRITE_TABLE_ID = "presentations";

import { Client, Account, Databases, ID, TablesDB } from "appwrite";

export type AppwriteTableRow = {
  $id: string;
  OwnerId: string;
  Presentation: string;
  $createdAt: string;
  $updatedAt: string;
  $sequence: number;
  $tableId: string;
  $databaseId: string;
  $permissions: string[];
};

const client = new Client()
  .setEndpoint(VITE_APPWRITE_ENDPOINT)
  .setProject(VITE_APPWRITE_PROJECT_ID);

const account = new Account(client);
const databases = new Databases(client);
const tablesDB = new TablesDB(client);

export {
  client,
  account,
  databases,
  ID,
  tablesDB,
  VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_TABLE_ID,
};
