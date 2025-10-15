
"use server";

import { z } from "zod";

const loginSchema = z.object({
  role: z.enum(['admin', 'citizen']),
  username: z.string().optional(),
  password: z.string().optional(),
});

type LoginResult = 
  | { success: true; role: 'admin' | 'citizen'; redirectPath: string }
  | { success: false; error: string };

export async function handleLogin(credentials: z.infer<typeof loginSchema>): Promise<LoginResult> {
  const validatedCredentials = loginSchema.safeParse(credentials);

  if (!validatedCredentials.success) {
    return { success: false, error: "Invalid credentials format." };
  }

  const { role, username, password } = validatedCredentials.data;

  // Mock authentication logic
  if (role === 'admin') {
    // For admin, allow any username/password as long as they are not empty.
    if (!username || !password) {
      return { success: false, error: "Username and password are required for admin login." };
    }
    return { success: true, role: 'admin', redirectPath: '/admin/dashboard' };
  }

  if (role === 'citizen') {
    return { success: true, role: 'citizen', redirectPath: '/citizen/dashboard' };
  }
  
  return { success: false, error: "Invalid role specified." };
}
