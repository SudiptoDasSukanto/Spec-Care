import { toast } from "react-toastify";

export const handleChangePassword = async ( formData, setFormErrors) => {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        const res = await fetch(`${import.meta.env.VITE_Backend}/all/changePassword`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                 'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({
                email: user.email,
                oldPassword: formData.oldPassword,
                newPassword: formData.newPassword,
                confirmPassword: formData.confirmPassword
            })
        });

        const data = await res.json();
        if (data.statusCodeValue==406) {
            setFormErrors((prev) => ({...prev, oldPasswordError: "Password is not correct"}));
            return null;
        }
        return true;
    } catch (error) {
        toast.error(error.message || "Something went wrong");
        console.log(error);
    }
};
