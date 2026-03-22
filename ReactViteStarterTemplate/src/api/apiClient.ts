import axios from "axios";
import { z } from "zod";
import type { AuthUser } from "../store/use-auth-store";

const authUserSchema = z.object({
  id: z.string(),
  username: z.string(),
  email: z.string(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  roles: z.array(z.string()),
});

const authSessionSchema = z.object({
  authenticated: z.boolean(),
  user: authUserSchema.nullable(),
});

const registrationPayloadSchema = z.object({
  username: z.string().min(3),
  email: z.email(),
  password: z.string().min(8),
  firstName: z.string().trim().optional(),
  lastName: z.string().trim().optional(),
});

export type AuthSession = {
  authenticated: boolean;
  user: AuthUser | null;
};

export type RegistrationPayload = z.infer<typeof registrationPayloadSchema>;

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  withCredentials: true,
});

export const fetchAndValidate = async <T extends z.ZodTypeAny>(
  url: string,
  schema: T,
): Promise<z.infer<T>> => {
  const { data } = await apiClient.get(url);
  return schema.parse(data);
};

export async function getCurrentUser(): Promise<AuthSession> {
  return fetchAndValidate("/public/auth/me", authSessionSchema);
}

export async function registerUser(payload: RegistrationPayload) {
  const validatedPayload = registrationPayloadSchema.parse(payload);

  await apiClient.post("/public/register", validatedPayload);
}
