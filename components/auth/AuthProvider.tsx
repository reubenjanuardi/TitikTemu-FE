"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { useMutation, useQuery } from "@apollo/client/react";
import { ME_QUERY } from "@/graphql/queries";
import {
  LOGIN_MUTATION,
  REGISTER_MUTATION,
} from "@/graphql/mutations";
import { clearToken, getToken, setToken } from "@/lib/auth";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (input: { email: string; password: string }) => Promise<void>;
  register: (input: {
    email: string;
    password: string;
    name: string;
  }) => Promise<void>;
  logout: () => void;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type LoginResponse = {
  login: {
    token: string;
    user: AuthUser;
  };
};

type RegisterResponse = {
  register: {
    token: string;
    user: AuthUser;
  };
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => getToken());

  const { data, loading: meLoading, refetch } = useQuery<{ me: AuthUser | null }>(ME_QUERY, {
    skip: !token,
    fetchPolicy: "network-only",
  });

  const [doLogin, { loading: loginLoading }] = useMutation<LoginResponse>(
    LOGIN_MUTATION
  );
  const [doRegister, { loading: registerLoading }] = useMutation<RegisterResponse>(
    REGISTER_MUTATION
  );

  const login = useCallback(
    async (input: { email: string; password: string }) => {
      const res = await doLogin({ variables: input });
      const authToken: string | undefined = res.data?.login?.token;
      if (authToken) {
        setToken(authToken);
        setTokenState(authToken);
        await refetch();
      } else {
        throw new Error("Login gagal. Periksa email dan password.");
      }
    },
    [doLogin, refetch]
  );

  const register = useCallback(
    async (input: { email: string; password: string; name: string }) => {
      const res = await doRegister({ variables: input });
      const authToken: string | undefined = res.data?.register?.token;
      if (authToken) {
        setToken(authToken);
        setTokenState(authToken);
        await refetch();
      } else {
        throw new Error("Registrasi gagal. Coba lagi.");
      }
    },
    [doRegister, refetch]
  );

  const logout = useCallback(() => {
    clearToken();
    setTokenState(null);
  }, []);

  const refresh = useCallback(async () => {
    if (!token) return;
    await refetch();
  }, [token, refetch]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: (data?.me as AuthUser | null) ?? null,
      token,
      loading: meLoading || loginLoading || registerLoading,
      login,
      register,
      logout,
      refresh,
    }),
    [data?.me, token, meLoading, loginLoading, registerLoading, login, register, logout, refresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }
  return ctx;
}
