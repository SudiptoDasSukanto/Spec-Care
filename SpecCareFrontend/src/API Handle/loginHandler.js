import { toast } from "react-toastify";

export const loginHandler = async (email, password) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_Backend}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        

        const data = await res.json();
        if (data.statusCodeValue==400) {
            toast.error("Invalid Credentials");
            return null;
        }
        if (data.body) {
            localStorage.setItem('token', data.body.token);
            localStorage.setItem('user', JSON.stringify(data.body.appUser));
            toast.success("Login successful!");
        } else {
            toast.error("Login failed");
        }
        return true;
    } catch (error) {
        toast.error(error.message || "Something went wrong");
        console.log(error);
    }
};
