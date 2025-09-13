"use server"

import { FormState, SignupFormSchema, LoginFormSchema } from "./definitions";
import { fetchData, sendData } from "@/lib/service";
import { createSession, deleteUserSession, getUserSession } from "./session";
import redirectHard from "../redirectHard";

export async function signup(
    state: FormState,
    formData: FormData,
): Promise<FormState> {
    // 1. Validate fields
    const validationResult = SignupFormSchema.safeParse({
        name: formData.get('name'),
        surname: formData.get('surname'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        password: formData.get('password'),
        newsletter: formData.get('newsletter'),
    });

    // If any form fields are invalid, return early
    if (!validationResult.success) {
        return {
            errors: validationResult.error.flatten().fieldErrors,
        }
    }

    // 2. Create user
    const { name, surname, email, phone, password, newsletter } = validationResult.data;

    const userData = await sendData('auth/register', {
        name,
        surname,
        email,
        phone,
        password,
    });

    if (newsletter == "on") {
        try {
            const response = await sendData("email/subscribeEmail", { email, phone_number: phone })
        } catch(error) {
            console.log("signup's klaviyo subscription returned error: ", error)
        }
    }

    // 3. Create session
    if (userData && userData.token) {
        await createSession(userData.token);
    } else if (userData && userData.error) {
        return {
            error: userData.error,
        }
    } else if (userData.message) {
        return {
            error: userData.message
        }
    } else {
        throw new Error("No token, error or message received from server");
    }

}

export async function getUser() {
    const userData = await fetchData('auth/me');

    return userData;
}

export async function login(
    state: FormState,
    formData: FormData,
): Promise<FormState> {

    console.log("login action called");

    // 1. Validate fields
    const validationResult = LoginFormSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password'),
    });

    // If any form fields are invalid, return early
    if (!validationResult.success) {
        return {
            errors: validationResult.error.flatten().fieldErrors,
        }
    }

    // 2. Create session
    const { email, password } = validationResult.data;

    const userData = await sendData('auth/login', {
        email,
        password,
    });

    if (userData && userData.token) {
        await createSession(userData.token);
    } else if (userData && userData.error) {
        return {
            error: userData.error,
        }
    } else if (userData.message) {
        return {
            error: userData.message
        }
    } else {
        throw new Error("No token, error or message received from server");
    }
}

export async function logout() {
    await deleteUserSession();
    redirectHard('/');
}