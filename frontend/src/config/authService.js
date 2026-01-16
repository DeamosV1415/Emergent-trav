// auth-service.js - DO NOT MODIFY THIS FILE
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signInWithPopup, 
    updateProfile,
    signOut as firebaseSignOut
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "./firebase";

// Sign up with email and password
export const signUpWithEmail = async (email, password, fullName, username) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update profile with full name
        await updateProfile(user, { displayName: fullName });

        // Create user document in Firestore
        await setDoc(doc(db, "users", user.uid), {
            fullName,
            username,
            email,
            createdAt: new Date().toISOString(),
            trips: [],
            countries: 0,
            followers: 0
        });

        return { user, error: null };
    } catch (error) {
        console.error("Error signing up:", error);
        return { user: null, error: error.message };
    }
};

// Sign in with email and password
export const signInWithEmail = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { user: userCredential.user, error: null };
    } catch (error) {
        console.error("Error signing in:", error);
        return { user: null, error: error.message };
    }
};

// Sign in with Google
export const signInWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;

        // Check if user document exists, if not create it
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (!userDoc.exists()) {
            await setDoc(doc(db, "users", user.uid), {
                fullName: user.displayName,
                username: user.email.split('@')[0],
                email: user.email,
                createdAt: new Date().toISOString(),
                trips: [],
                countries: 0,
                followers: 0
            });
        }

        return { user, error: null };
    } catch (error) {
        console.error("Error with Google sign-in:", error);
        return { user: null, error: error.message };
    }
};

// Sign out
export const signOut = async () => {
    try {
        await firebaseSignOut(auth);
        return { error: null };
    } catch (error) {
        console.error("Error signing out:", error);
        return { error: error.message };
    }
};

// Get user data from Firestore
export const getUserData = async (uid) => {
    try {
        const userDoc = await getDoc(doc(db, "users", uid));
        if (userDoc.exists()) {
            return { data: userDoc.data(), error: null };
        }
        return { data: null, error: "User not found" };
    } catch (error) {
        console.error("Error fetching user data:", error);
        return { data: null, error: error.message };
    }
};

// Update user data in Firestore
export const updateUserData = async (uid, data) => {
    try {
        await setDoc(doc(db, "users", uid), data, { merge: true });
        return { error: null };
    } catch (error) {
        console.error("Error updating user data:", error);
        return { error: error.message };
    }
};
