import {
  tablesDB,
  VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_TABLE_ID,
  type AppwriteTableRow,
} from "../../../appwrite";
import type { Presentation } from "../../stock/types";
import presentationSchema from "./presentationSchema.json";
import Ajv from "ajv";

const ajv = new Ajv();

const validatePresentation = ajv.compile(presentationSchema);

export async function loadAndValidatePresentation(id: string) {
  try {
    const row = await tablesDB.getRow<AppwriteTableRow>({
      databaseId: VITE_APPWRITE_DATABASE_ID,
      tableId: VITE_APPWRITE_TABLE_ID,
      rowId: id,
    });
    console.log(row);
    const presentation = JSON.parse(row.Presentation);

    const temp = validatePresentation(presentation);
    console.log(temp);
    if (validatePresentation(presentation)) {
      return presentation as Presentation;
    }
    return undefined;
  } catch (err) {
    console.error(err);
    throw err;
  }
}
