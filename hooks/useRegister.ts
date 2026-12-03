"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/schemas/register";
import { authClient } from "@/lib/auth-client";

export const useRegister = () => {

    const [apiError, setApiError ] = useState<string>("");

    const onSubmit = async(values: RegisterFormValues) => {

        setApiError("");

        const { data, error } = await authClient.signUp.email({ 
            name: values.name, 
            email: values.email, 
            password: values.password, 
        });

        if(error) {
            const errorMessage = error.message ?? "会員登録に失敗しました";
            setApiError(errorMessage);
            return;
        }
    };
    
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormValues>(
        {
            resolver: zodResolver(registerSchema),
            defaultValues: {
                name: "",
                email: "",
                password: "",
            }
        }
    );
};