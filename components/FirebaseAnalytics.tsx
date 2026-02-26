"use client"

import { useEffect } from 'react'
import { analytics } from '@/lib/firebase'

export default function FirebaseAnalytics() {
    useEffect(() => {
        // This just ensures analytics is initialized on the client side
        if (analytics) {
            console.log("Firebase Analytics initialized");
        }
    }, []);

    return null;
}
