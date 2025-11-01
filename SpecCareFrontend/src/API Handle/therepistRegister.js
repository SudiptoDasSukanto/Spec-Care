import { toast } from "react-toastify";

export const registerTherapist = async (firstName, lastName, email, mobile, password, degree, registrationNumber) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_Backend}/auth/registerTherapist`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                appUser: {
                    firstName,
                    lastName,
                    email,
                    contactNo: mobile,
                    password
                },
                degrees: degree,
                registrationNumber
            })
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Server error");
        }

        const data = await res.json();

        if (data.statusCodeValue == 201) {
            toast.success("Registration successful!");
            localStorage.setItem('user',JSON.stringify(data.appUser))
            return true;
        } else {
            toast.error("Registration failed: " + (data.apiResponse.message || "Something went wrong"));
            return false;
        }
    } catch (error) {
        toast.error(error.message || "Something went wrong");
        console.error(error);
        return false;
    }
};
