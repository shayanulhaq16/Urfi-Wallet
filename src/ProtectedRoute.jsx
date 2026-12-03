import { Navigate, Outlet } from "react-router";
import { useEffect, useState } from "react";
import supabase from "./credentials";

const ProtectedRoute = () => {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        setLoading(false);
    };

    checkUser();

    const { data: { subscription } } =
        supabase.auth.onAuthStateChange((event, session) => {
            setUser(session?.user ?? null);
        });

    return () => subscription.unsubscribe();
}, []);

    if (loading) return <p>Loading...</p>;

    return user ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;