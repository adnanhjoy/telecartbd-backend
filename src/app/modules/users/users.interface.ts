export type IUser = {
    name: string
    email: string
    password: string
    image: string
    dob: string
    role?: 'user' | 'admin'
}