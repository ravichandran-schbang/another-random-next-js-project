"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

type LoginStep = "phone" | "password";

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [step, setStep] = useState<LoginStep>("phone");
    const [mobileNumber, setMobileNumber] = useState("");
    const [password, setPassword] = useState("");
    // const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
    // const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Check for error from URL (e.g., from NextAuth callback)
    useEffect(() => {
        const errorParam = searchParams.get("error");
        if (errorParam) {
            if (errorParam === "CredentialsSignin") {
                setError("Invalid credentials. Please try again.");
            } else {
                setError(errorParam);
            }
        }
    }, [searchParams]);

    const validatePhoneNumber = (phone: string): boolean => {
        // Remove spaces and check if it's a valid number
        const cleanPhone = phone.replace(/\s/g, "");
        return /^\d{10,12}$/.test(cleanPhone);
    };

    const handlePhoneSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!mobileNumber.trim()) {
            setError("Please enter your phone number");
            return;
        }

        if (!validatePhoneNumber(mobileNumber)) {
            setError("Phone number not registered");
            return;
        }

        // Move to password step
        setStep("password");
    };

    const handlePasswordSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        if (!password.trim()) {
            setError("Please enter your password");
            setIsLoading(false);
            return;
        }

        try {
            const fullMobileNumber = `${mobileNumber.replace(/\s/g, "")}`;

            const result = await signIn("credentials", {
                mobileNumber: fullMobileNumber,
                password,
                redirect: false,
            });

            console.log({ result });

            if (result?.error) {
                if (result.error === "PHONE_NOT_REGISTERED") {
                    setError("Phone number not registered");
                    setStep("phone");
                } else if (result.error === "INCORRECT_PASSWORD") {
                    setError("Incorrect Password");
                } else {
                    setError(result.error);
                }
                setIsLoading(false);
                return;
            }

            if (result?.ok) {
                setIsLoggedIn(true);
                // Redirect after short delay to show success state
                setTimeout(() => {
                    router.push("/");
                    router.refresh();
                }, 1500);
            }
        } catch (err) {
            setError("An error occurred. Please try again.");
            setIsLoading(false);
        }
    };

    const handleBackToPhone = () => {
        setStep("phone");
        setPassword("");
        setError(null);
    };

    const formatPhoneNumber = (value: string): string => {
        // Remove non-digits
        const digits = value.replace(/\D/g, "");
        // Format as needed (you can customize this)
        return digits;
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatPhoneNumber(e.target.value);
        setMobileNumber(formatted);
        setError(null);
    };

    return (
        <div className="min-h-screen bg-white flex pt-[104px] lg:pt-[120px]">
            {/* Left Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 lg:px-16">
                <div className="w-full max-w-md">
                    {isLoggedIn ? (
                        // Success State
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-8 h-8 text-green-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-semibold text-violet-80 mb-2">
                                logged in
                            </h1>
                            <p className="text-grey-60">Redirecting you...</p>
                        </div>
                    ) : (
                        <>
                            {/* Header */}
                            <div className="mb-8">
                                {step === "password" && (
                                    <button
                                        onClick={handleBackToPhone}
                                        className="flex items-center text-grey-60 hover:text-violet-80 mb-4 transition-colors"
                                    >
                                        <svg
                                            className="w-5 h-5 mr-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                            />
                                        </svg>
                                        Back
                                    </button>
                                )}
                                <h1 className="text-2xl lg:text-3xl font-semibold text-foreground mb-2">
                                    {step === "phone" ? "Log In to Dhamecha" : "Enter your password"}
                                </h1>
                                {step === "phone" && (
                                    <p className="text-grey-60">Access your retailer account</p>
                                )}
                            </div>

                            {/* Phone Number Form */}
                            {step === "phone" && (
                                <form onSubmit={handlePhoneSubmit} className="space-y-6">
                                    <div>
                                        <div className="flex">
                                            {/* Country Code Dropdown */}
                                            {/* <div className="relative">
                                                <button
                                                    type="button"
                                                    onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
                                                    className={`flex items-center gap-2 px-3 h-12 border rounded-l-lg bg-white hover:bg-grey-5 transition-colors ${error ? "border-red-500" : "border-grey-20"
                                                        }`}
                                                >
                                                    <span className="text-lg">{selectedCountry.flag}</span>
                                                    <span className="text-sm font-medium">{selectedCountry.code}</span>
                                                    <svg
                                                        className={`w-4 h-4 text-grey-60 transition-transform ${isCountryDropdownOpen ? "rotate-180" : ""
                                                            }`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M19 9l-7 7-7-7"
                                                        />
                                                    </svg>
                                                </button>

                                            
                                                {isCountryDropdownOpen && (
                                                    <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-grey-20 rounded-lg shadow-lg z-50">
                                                        {countryCodes.map((country) => (
                                                            <button
                                                                key={country.code}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedCountry(country);
                                                                    setIsCountryDropdownOpen(false);
                                                                }}
                                                                className="flex items-center gap-2 w-full px-3 py-2 hover:bg-grey-5 transition-colors first:rounded-t-lg last:rounded-b-lg"
                                                            >
                                                                <span className="text-lg">{country.flag}</span>
                                                                <span className="text-sm">{country.code}</span>
                                                                <span className="text-sm text-grey-60">{country.country}</span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div> */}

                                            {/* Phone Input */}
                                            <input
                                                type="tel"
                                                value={mobileNumber}
                                                onChange={handlePhoneChange}
                                                placeholder="Phone"
                                                className={`flex-1 h-12 px-4 border-t border-b border-r rounded-r-lg focus:outline-none focus:ring-2 focus:ring-violet-80 focus:border-transparent ${error ? "border-red-500" : "border-grey-20"
                                                    }`}
                                                autoFocus
                                            />
                                        </div>

                                        {/* Error Message */}
                                        {error && (
                                            <p className="mt-2 text-sm text-red-500">{error}</p>
                                        )}
                                    </div>

                                    {/* Continue Button */}
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full h-12 bg-violet-80 hover:bg-violet-90 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isLoading ? (
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                <span>→</span>
                                                <span>CONTINUE</span>
                                            </>
                                        )}
                                    </button>

                                    {/* Register Link */}
                                    <p className="text-center text-grey-60">
                                        New to Dhamecha?{" "}
                                        <Link
                                            href="/register"
                                            className="text-violet-80 hover:text-violet-90 underline font-medium"
                                        >
                                            Register Here
                                        </Link>
                                    </p>
                                </form>
                            )}

                            {/* Password Form */}
                            {step === "password" && (
                                <form onSubmit={handlePasswordSubmit} className="space-y-6">
                                    <div>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                value={password}
                                                onChange={(e) => {
                                                    setPassword(e.target.value);
                                                    setError(null);
                                                }}
                                                placeholder="••••••••"
                                                className={`w-full h-12 px-4 pr-12 border rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-80 focus:border-transparent ${error ? "border-red-500" : "border-grey-20"
                                                    }`}
                                                autoFocus
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-grey-40 hover:text-grey-60 transition-colors"
                                            >
                                                {showPassword ? (
                                                    <svg
                                                        className="w-5 h-5"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                                                        />
                                                    </svg>
                                                ) : (
                                                    <svg
                                                        className="w-5 h-5"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                        />
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth={2}
                                                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                        />
                                                    </svg>
                                                )}
                                            </button>
                                        </div>

                                        {/* Error Message */}
                                        {error && (
                                            <p className="mt-2 text-sm text-red-500">{error}</p>
                                        )}
                                    </div>

                                    {/* Continue Button */}
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full h-12 bg-violet-80 hover:bg-violet-90 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isLoading ? (
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                <span>→</span>
                                                <span>CONTINUE</span>
                                            </>
                                        )}
                                    </button>

                                    {/* Forgot Password Link */}
                                    <p className="text-center">
                                        <Link
                                            href="/forgot-password"
                                            className="text-violet-80 hover:text-violet-90 underline text-sm"
                                        >
                                            Forgot Password?
                                        </Link>
                                    </p>
                                </form>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Right Side - Image and Features */}
            <div className="hidden lg:flex w-1/2 bg-violet-5 items-center justify-center p-12 relative overflow-hidden">
                <div className="relative w-full max-w-lg">
                    {/* Close Button */}
                    <button
                        onClick={() => router.back()}
                        className="absolute -top-4 -right-4 w-10 h-10 bg-violet-80 hover:bg-violet-90 rounded-full flex items-center justify-center text-white transition-colors z-10"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>

                    {/* Main Image */}
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src="/login-hero.jpg"
                            alt="Dhamecha retailer"
                            fill
                            className="object-cover"
                            priority
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                        {/* Feature List - Overlaid on image */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <span className="w-5 h-5 rounded-full bg-violet-80 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </span>
                                    <span className="text-sm font-medium">
                                        Trusted by Independent retailers across the UK
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-5 h-5 rounded-full bg-violet-80 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </span>
                                    <span className="text-sm font-medium">
                                        Exclusive savings and perks for DMART members
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-5 h-5 rounded-full bg-violet-80 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </span>
                                    <span className="text-sm font-medium">
                                        Weekly deals from leading suppliers
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}