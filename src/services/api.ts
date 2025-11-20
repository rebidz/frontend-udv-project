import { User, UserUpdate, LoginForm } from '../types/user';

const API_BASE_URL = 'http://localhost:8000';

class ApiService {
    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        const url = `${API_BASE_URL}${endpoint}`;
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json();
    }

    private getTokenFromCookies(): string | null {
        return document.cookie
            .split('; ')
            .find(row => row.startsWith('token='))
            ?.split('=')[1] || null;
    }

    async login(formData: LoginForm): Promise<void> {
        const formDataEncoded = new URLSearchParams();
        formDataEncoded.append('email', formData.email);
        formDataEncoded.append('password', formData.password);

        await this.request('/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formDataEncoded.toString(),
            credentials: 'include',
        });
    }

    async logout(): Promise<void> {
        await this.request('/auth/logout', {
            method: 'POST',
            credentials: 'include',
        });
    }

    async getCurrentUser(): Promise<User> {
        const token = this.getTokenFromCookies();
        const url = `/users/me${token ? `?jwt_token=${encodeURIComponent(token)}` : ''}`;

        return this.request(url, {
            credentials: 'include',
        });
    }

    async updateUser(userId: string, userData: UserUpdate): Promise<User> {
        const token = this.getTokenFromCookies();
        const url = `/users/${userId}${token ? `?jwt_token=${encodeURIComponent(token)}` : ''}`;

        return this.request(url, {
            method: 'PATCH',
            body: JSON.stringify(userData),
            credentials: 'include',
        });
    }
}

export const apiService = new ApiService();