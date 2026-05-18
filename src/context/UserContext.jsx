import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../database/supabase";

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.error("Errore logout:", error.message);
  };

  
const updateProfile = async (updates) => {
  try {
    
    const currentMetadata = user?.user_metadata || {};
    
    const mergedMetadata = { ...currentMetadata, ...updates };
    
    const { data: userData, error: userError } = await supabase.auth.updateUser({
      data: mergedMetadata
    });

    if (userError) throw new Error(userError.message);

    const { error: profileError } = await supabase
      .from("profiles")
      .upsert({ 
        id: user.id, 
        ...updates,
        updated_at: new Date().toISOString()
      });

    if (profileError && profileError.code !== "PGRST116") {
      console.error("Errore aggiornamento profiles:", profileError);
    }

    setUser(userData.user);
    
    return { success: true, user: userData.user };
  } catch (error) {
    console.error("Errore aggiornamento profilo:", error.message);
    return { success: false, error: error.message };
  }
};

  const value = {
    user,
    loading,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth deve essere usato dentro un AuthProvider");
  }
  return context;
}