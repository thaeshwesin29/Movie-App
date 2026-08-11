import { Client, TablesDB } from "appwrite";

const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const tablesDB = new TablesDB(client);

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;

async function setup() {
  console.log("Endpoint:", process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT);
  console.log("Project:", process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID);
  console.log("Database:", DATABASE_ID);
  console.log("Table:", TABLE_ID);

  try {
    await tablesDB.createTable(DATABASE_ID, TABLE_ID, "Trending Movies");
    console.log("Table created!");
  } catch (e: any) {
    if (e.code === 409) console.log("Table already exists, skipping...");
    else throw e;
  }

  console.log("\nSetup complete! Create columns in Appwrite Console.");
}

setup().catch((e) => {
  console.error("Setup failed:", e.message);
  process.exit(1);
});
