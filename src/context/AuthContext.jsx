//this file automatically upadates when the user logs in or logs out

import { createContext, useContext, useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        //check if user is already logged in
        const session = supabase.auth.getSession()
        session.then(({ data }) => {
            setUser(data?.session?.user ?? null)
            setLoading(false)
        })

        //listen to login/logout
        const {
            data: listener } = supabase.auth.onAuthStateChange(
                (_event, session) => {
                    setUser(session?.user || null)
                }
            )

        return () => {
            listener.subscription.unsubscribe();
        };
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};


export const useAuth = () => {
    return useContext(AuthContext)
}