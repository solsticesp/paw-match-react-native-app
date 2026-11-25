
import { auth } from "./api";

export const register = async (email, password, firstName, lastName) => {
    try {
        const result = await auth.post('/signup', {
            email,
            password,
            data: {
                first_name: firstName,
                last_name: lastName
            }
        });

        return result.data;

    } catch (error) {
        console.log("Registration error:", error.response?.data || error.message);

        throw new Error(
            error.response?.data?.msg ||
            error.response?.data?.message ||
            "Registration failed. Please try again."
        );
    }
};

export const login = async (email, password) => {
    try {
        const result = await auth.post('/token?grant_type=password', {
            email,
            password,
        });

        return result.data;

    } catch (error) {
        const supabaseMessage = error.response?.data?.msg;

        if (supabaseMessage === "Invalid login credentials") {
            throw new Error("Incorrect email or password.");
        }

        throw new Error(
            error.response?.data?.message ||
            "Something went wrong. Please try again."
        );
    }
};
