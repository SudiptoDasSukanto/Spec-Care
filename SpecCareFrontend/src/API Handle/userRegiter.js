import { toast } from "react-toastify";

export const userRegister = async (firstName, lastName, email, mobile, password) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_Backend}/auth/registerUser`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ firstName, lastName, email, contactNo: mobile, password })
        });

        const data = await res.json();

        if (!res.ok) {
            toast.error(data.message || "Something went wrong!");
            return false;
        }

        if (data.statusCodeValue === 201) {
            toast.success("Registration successful!");
            localStorage.setItem('user',JSON.stringify(data.appUser))
            return true;
        } else {
            toast.error("Registration failed");
            return false;
        }
    } catch (error) {
        toast.error(error.message || "Something went wrong");
        console.error(error);
        return false;
    }
};
