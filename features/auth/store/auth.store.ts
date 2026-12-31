import { create } from "zustand"
type AuthState = {
    email: string,
    isVerified: boolean,
    setEmail: (email: string) => void,
    setIsVerified: (isVerified: boolean) => void
}
const useAuthStore = create<AuthState>((set) => ({
    email: "",
    isVerified: false,
    setEmail: (email) => set({ email }),
    setIsVerified: (isVerified) => set({ isVerified })
}))

export default useAuthStore