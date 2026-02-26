import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, addDoc, Timestamp } from "firebase/firestore";
import dotenv from "dotenv";

dotenv.config();

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seed() {
    console.log("🚀 Starting Firestore Seeding...");

    try {
        // 1. Seed Demo User
        const demoUserId = "demo-user-id"; // This would normally be the UID from Auth
        await setDoc(doc(db, "users", demoUserId), {
            email: "demo@defi.monitor",
            role: "ADMIN",
            walletAddress: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
            lastLogin: Timestamp.now(),
            createdAt: Timestamp.now()
        });
        console.log("✅ Seeded user: demo@defi.monitor");

        // 2. Seed Initial Alerts
        const alerts = [
            {
                userId: demoUserId,
                type: "SCAM_DETECTED",
                severity: "CRITICAL",
                message: "Honeypot behavior detected in 'TigerPoolV2' contract.",
                createdAt: Timestamp.now(),
                read: false
            },
            {
                userId: demoUserId,
                type: "WHALE_MOVEMENT",
                severity: "HIGH",
                message: "Whale wallet 0x3f1...8e21 moved 1.2M ARB to Binance.",
                createdAt: Timestamp.fromDate(new Date(Date.now() - 3600000)), // 1 hour ago
                read: false
            },
            {
                userId: demoUserId,
                type: "SUSPICIOUS_TX",
                severity: "MEDIUM",
                message: "High frequency swapping detected in account 0xabc...def",
                createdAt: Timestamp.fromDate(new Date(Date.now() - 86400000)), // 1 day ago
                read: true
            }
        ];

        for (const alert of alerts) {
            await addDoc(collection(db, "alerts"), alert);
        }
        console.log("✅ Seeded initial alerts");

        // 3. Seed Mock Protocols (Optional, but good for testing)
        const protocols = [
            { name: "Aave V3", riskLevel: "LOW", tvl: "2.4B", status: "AUDITED" },
            { name: "Curve", riskLevel: "MEDIUM", tvl: "1.8B", status: "AUDITED" },
            { name: "RiskPool", riskLevel: "CRITICAL", tvl: "120M", status: "FLAGGED" }
        ];

        for (const p of protocols) {
            await setDoc(doc(db, "protocols", p.name.toLowerCase().replace(" ", "-")), p);
        }
        console.log("✅ Seeded protocol metadata");

        console.log("✨ Seeding complete!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Seeding failed:", error);
        process.exit(1);
    }
}

seed();
