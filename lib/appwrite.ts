import { Client, Account, Databases, Storage, Teams } from 'appwrite';

// Initialize the Appwrite client
const client = new Client();

// Use environment variables for configuration
const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;

if (endpoint) {
  client.setEndpoint(endpoint);
}

if (projectId) {
  client.setProject(projectId);
}

// Initialize Appwrite services
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const teams = new Teams(client);

// We'll export the client for direct use when needed
export { client };

// Database and collection IDs from env variables
export const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID ?? '';
export const PATIENTS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_PATIENTS_COLLECTION_ID ?? '';
export const APPOINTMENTS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_APPOINTMENTS_COLLECTION_ID ?? '';
export const PRESCRIPTIONS_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_PRESCRIPTIONS_COLLECTION_ID ?? '';

// Helper function to check if user is logged in
export async function isLoggedIn(): Promise<boolean> {
  try {
    const currentAccount = await account.get();
    return Boolean(currentAccount?.$id);
  } catch {
    return false;
  }
}