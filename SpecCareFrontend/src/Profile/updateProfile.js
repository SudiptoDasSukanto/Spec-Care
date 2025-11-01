import { toast } from "react-toastify";

export const updateProfile = async ( updatedData) => {
  try {
    const userId = JSON.parse(localStorage.getItem('user')).id;
    const response = await fetch(`${import.meta.env.VITE_Backend}/all/update/${userId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(updatedData),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to update profile");
    }

    
    toast.success("Profile updated successfully");
    return data;
  } catch (error) {
    toast.error(error.message || "An error occurred while updating profile");
    console.error("Error updating profile:", error);
    return null;
  }
};
