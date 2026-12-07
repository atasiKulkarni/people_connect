
export type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface LoginList {
    id: number;
    name: string;
    email:string;
  }

  export interface LoginState {
  isAuthenticated: boolean;
  loading: boolean;
    items: LoginList[];
    token: string |  null;
    // status: Status;
    error: string | null;
  }