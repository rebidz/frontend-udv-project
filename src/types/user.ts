export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  middle_name?: string;
  birthday?: string;
  city?: string;
  department?: string;
  supervisor?: string;
  started_working?: string;
  telephone_number?: string;
  tg_username?: string;
  about_myself?: string;
  is_active: boolean;
  is_superuser: boolean;
}

export interface UserUpdate {
  first_name?: string;
  last_name?: string;
  middle_name?: string;
  birthday?: string;
  city?: string;
  department?: string;
  supervisor?: string;
  started_working?: string;
  email?: string;
  telephone_number?: string;
  tg_username?: string;
  about_myself?: string;
}

export interface LoginForm {
  email: string;
  password: string;
}

