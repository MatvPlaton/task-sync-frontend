'use server';

import { redirect } from "next/navigation";
import { api } from "./axios";
import { cookies } from "next/headers";

export async function authenticate(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  try {
    const res = await api.post("/auth/login", {
      email,
      password,
    });
    
    return {
      success: true,
      tokens: res.data
    };
  } catch(e: any) {
    if (e?.response?.status === 401) {
      return { 
        success: false, 
        error: "Invalid email or password" 
      };
    }
    
    return { 
      success: false, 
      error: "Login failed. Please try again." 
    };
  }
}

export async function login(formData: FormData) {
  const result = await authenticate(formData);
  
  if (!result.success) {
    
    return result; 
  }
  
  const cookieStore = await cookies();
  
  cookieStore.set("accessToken", result.tokens.accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60
  });

  cookieStore.set("refreshToken", result.tokens.refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/auth/refresh",
    maxAge: 60 * 60 * 24 * 30, 
  });
  
  redirect("/dashboard/home");
}

export async function register(formData: FormData) {
  return;
}