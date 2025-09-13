"use client";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast"
import { sendData } from "@/lib/service";

const EmailForm: React.FC = () => {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const { toast } = useToast()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            toast({
                title: "Hata",
                description: "Lütfen email adresinizi giriniz.",
                variant: "destructive",
                duration: 2000,
            });
            return;
        }

        try {
            setIsLoading(true);
            const response = await sendData("email/subscribeEmail", { email })

            console.log(response)

            if (!response.success || response.success === null || response.success === undefined) {
                throw new Error(response.message || "Bir hata oluştu.");
            }

            toast({
                title: "Hoşgeldiniz!",
                description: response.message,
                duration: 2000,
            });

            if (window.klaviyo) {
                window.klaviyo.identify({'email': email})
            }

            setEmail("");
        } catch (error) {
            toast({
                title: "Hata",
                description: error instanceof Error ? error.message : "Abone olma işlemi başarısız oldu.",
                variant: "destructive",
                duration: 2000,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form className="flex flex-col sm:flex-row gap-2" onSubmit={handleSubmit}>
            <Input
                type="email"
                placeholder="E-mail adresiniz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
            />
            <Button type="submit" disabled={isLoading}>
                {isLoading ? "İşleniyor..." : "Abone ol"}
            </Button>
        </form>
    );
};

export default EmailForm;