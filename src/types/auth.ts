export interface AuthResult {
  access_token: string;
  token_type: string;
  expires_in: number;
  user:AuthUser
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  roles: string[];
  disabled: boolean;
}
export interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
  isAuthenticated: boolean;
}

export interface ProtectedData {
  message: string;
  data: string[];
  user: {
    id: number;
    email: string;
    name: string;
  };
}
