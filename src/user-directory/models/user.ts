export interface User {
avatar: string;
name: string;
email: string;
gender: GenderFilter;
}
export type GenderFilter = 'all' | 'male' | 'female';