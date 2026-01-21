const VITE_APPWRITE_PROJECT_ID = "6928caa1002d22c1906d";
const VITE_APPWRITE_ENDPOINT = "https://fra.cloud.appwrite.io/v1";
const VITE_APPWRITE_DATABASE_ID = "6929fa9900169306e1ce";
const VITE_APPWRITE_TABLE_ID = "presentations";
const VITE_APPWRITE_BUCKET_ID = "692a2712003aec1bef40";

import { Client, Account, Databases, Storage, ID, TablesDB } from "appwrite";
import initialPresentation from "./src/common/store/initialPresentation";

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
const storage = new Storage(client);

const uploadImage = async (file: File) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];

  if (!allowedTypes.includes(file.type))
    throw new Error("Неподдерживемый тип изображения");

  const response = await storage.createFile({
    bucketId: VITE_APPWRITE_BUCKET_ID,
    fileId: ID.unique(),
    file,
  });
  const url = await storage.getFileView({
    bucketId: VITE_APPWRITE_BUCKET_ID,
    fileId: response.$id,
  });

  return {
    id: response.$id,
    url: url,
  };
};

const uploadImageByUrl = async (url: string) => {
  const response = await fetch(url);
  const blob = await response.blob();
  const extension = blob.type.split("/")[1] || "png";

  const file = new File([blob], `image.${extension}`, { type: blob.type });

  return uploadImage(file);
};

const createPresentation = async (OwnerID: string) => {
  try {
    const id = ID.unique();
    const response = await tablesDB.createRow({
      databaseId: VITE_APPWRITE_DATABASE_ID,
      tableId: VITE_APPWRITE_TABLE_ID,
      rowId: id,
      data: {
        OwnerID,
        Presentation: JSON.stringify({ ...initialPresentation, id }),
      },
    });
    return response;
  } catch (err) {
    console.error(err);
  }
};

const deletePresentation = async (rowId: string) => {
  try {
    await tablesDB.deleteRow({
      databaseId: VITE_APPWRITE_DATABASE_ID,
      tableId: VITE_APPWRITE_TABLE_ID,
      rowId,
    });
  } catch (err) {
    console.error(err);
  }
};

export {
  client,
  account,
  databases,
  ID,
  tablesDB,
  VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_TABLE_ID,
  uploadImage,
  uploadImageByUrl,
  createPresentation,
  deletePresentation,
};
