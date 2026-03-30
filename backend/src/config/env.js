import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from root (two levels up from src/config/)
const envPath = path.join(__dirname, "../../.env");
dotenv.config({ path: envPath });

export const loadEnv = () => {
    dotenv.config({ path: envPath });
};

export const PORT = process.env.PORT || 5000;
export const MONGODB_URI = process.env.MONGODB_URI;
export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRE = process.env.JWT_EXPIRE || "7d";
export const NODE_ENV = process.env.NODE_ENV || "development";
export const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

// Debug log (remove in production)
console.log("Environment loaded:");
console.log("- PORT:", PORT);
console.log("- MONGODB_URI:", MONGODB_URI ? "✓ Set" : "✗ Missing");
console.log("- JWT_SECRET:", JWT_SECRET ? "✓ Set" : "✗ Missing");
