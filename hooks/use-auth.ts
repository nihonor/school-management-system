import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { setAuthToken } from "@/lib/api";

interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: "admin" | "teacher" | "student" | "hod" | "finance";
  department?: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  // Check authentication status on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    try {
      const token = localStorage.getItem("access_token");
      const userData = localStorage.getItem("user");

      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
        setAuthToken(token);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Error checking auth:", error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const login = (userData: User, token: string, refreshToken?: string) => {
    try {
      localStorage.setItem("access_token", token);
      localStorage.setItem("user", JSON.stringify(userData));
      if (refreshToken) {
        localStorage.setItem("refresh_token", refreshToken);
      }

      setUser(userData);
      setIsAuthenticated(true);
      setAuthToken(token);

      toast({
        title: "Login Successful",
        description: `Welcome back, ${userData.first_name}!`,
      });

      // Redirect based on role
      const roleRoutes = {
        admin: "/admin",
        teacher: "/teacher",
        student: "/student",
        hod: "/hod",
        finance: "/finance",
      };

      router.push(roleRoutes[userData.role] || "/");
    } catch (error) {
      console.error("Error during login:", error);
      toast({
        title: "Login Error",
        description: "An error occurred during login. Please try again.",
        variant: "destructive",
      });
    }
  };

  const logout = async () => {
    try {
      // Get refresh token for blacklisting
      const refreshToken = localStorage.getItem("refresh_token");
      
      // Call backend logout to blacklist the token
      if (refreshToken) {
        try {
          const { api } = await import("@/lib/api");
          await api.logout(refreshToken);
        } catch (error) {
          // Continue with logout even if backend call fails
          console.error("Error calling backend logout:", error);
        }
      }
      
      // Clear all auth data
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      
      // Clear API auth token
      setAuthToken(null);
      
      // Reset state
      setUser(null);
      setIsAuthenticated(false);

      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });

      // Redirect to login
      router.push("/login");
    } catch (error) {
      console.error("Error during logout:", error);
      toast({
        title: "Logout Error",
        description: "An error occurred during logout.",
        variant: "destructive",
      });
    }
  };

  const requireAuth = (allowedRoles?: string[]) => {
    if (loading) return false;

    if (!isAuthenticated || !user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to access this page.",
        variant: "destructive",
      });
      router.push("/login");
      return false;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      router.push("/login");
      return false;
    }

    return true;
  };

  const hasRole = (roles: string | string[]): boolean => {
    if (!user) return false;
    const roleArray = Array.isArray(roles) ? roles : [roles];
    return roleArray.includes(user.role);
  };

  return {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    requireAuth,
    hasRole,
    checkAuth,
  };
}
