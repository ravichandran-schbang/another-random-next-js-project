"use client";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Dropdown from "../Dropdown";
import { PhoneInput } from "react-simple-phone-input";
import "react-simple-phone-input/dist/style.css";
import { ChevronUp } from "lucide-react";
import Button from "../ui/buttonAnimation";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { SingleValue } from "react-select";

type OptionType = {
    value: string;
    label: string;
};

type PhoneType = {
    country: string;
    code: string;
    dialCode: string;
    value: string;
    valueWithoutPlus: string;
};

type FormData = {
    business_name: string;
    contact_person: string;
    phone: PhoneType;
    email: string;
    address_line1: string;
    address_line2?: string;
    city: string;
    postcode: string;
    current_wholesalers?: string;
    hear_about_us: SingleValue<OptionType>;
};

export default function Form() {
    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            business_name: "",
            contact_person: "",
            phone: { country: "", value: "", code: "", dialCode: "", valueWithoutPlus: "" },
            email: "",
            address_line1: "",
            address_line2: "",
            city: "",
            postcode: "",
            current_wholesalers: "",
            hear_about_us: null,
        },
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useRouter();

    const HearAboutUsOpt: OptionType[] = [
        { value: "Google Search", label: "Google Search" },
        { value: "Social Media", label: "Social Media" },
        { value: "Friends or Family", label: "Friends or Family" },
        { value: "Advertisement", label: "Advertisement" },
        { value: "Other", label: "Other" },
    ];

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);

        try {
            const formData = new FormData();

            formData.append("business_name", data?.business_name);
            formData.append("contact_person", data?.contact_person);
            formData.append("phone_number", data?.phone?.value);
            formData.append("email_address", data?.email);
            formData.append("store_address_line_one", data?.address_line1);
            formData.append("store_address_line_two", data?.address_line2 || "");
            formData.append("city_or_town", data?.city);
            formData.append("postcode", data?.postcode);
            formData.append("whole_salers_or_suppliers", data?.current_wholesalers || "");
            formData.append("how_you_heard", data?.hear_about_us?.value || "");

            const response = await fetch("/api/RetailerForm", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (result.success) {
                toast.success("Form submitted successfully!");
                reset();
                navigate.push("/thank-you?from=retailer-form&submitted=true");
            } else {
                toast.error(result.message || "Submission failed. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            toast.error("Error submitting form. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form
            className="flex flex-col gap-y-6 lg:gap-y-[30px] lg:w-[55%]"
            id="retailer_form"
            onSubmit={handleSubmit(onSubmit)}
        >
            {/* Business Name */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Business Name <span className="text-grey-40">(required)</span>
                </label>
                <input
                    type="text"
                    placeholder="Enter your registered trading name"
                    {...register("business_name", {
                        required: "Business Name is required. Please fill in this field to continue.",
                    })}
                    className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter placeholder:text-grey-30 ${errors.business_name ? "border-red-500" : "border-[#CCCCCC]"
                        }`}
                    disabled={isSubmitting}
                />
                {errors.business_name && (
                    <p className="text-red-500 text-sm">{errors.business_name.message}</p>
                )}
            </div>

            {/* Contact Person */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Contact Person <span className="text-grey-40">(required)</span>
                </label>
                <input
                    type="text"
                    placeholder="Full Name of main point of contact"
                    {...register("contact_person", {
                        required: "Contact Person is required. Please fill in this field to continue.",
                    })}
                    className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter placeholder:text-grey-30 ${errors.contact_person ? "border-red-500" : "border-[#CCCCCC]"
                        }`}
                    disabled={isSubmitting}
                />
                {errors.contact_person && (
                    <p className="text-red-500 text-sm">{errors.contact_person.message}</p>
                )}
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Phone Number <span className="text-grey-40">(required)</span>
                </label>
                <Controller
                    control={control}
                    name="phone"
                    rules={{ required: "Please enter a valid phone number." }}
                    render={({ field }) => (
                        <div className={isSubmitting ? "pointer-events-none opacity-50" : ""}>
                            <PhoneInput
                                {...field}
                                country="GB"
                                placeholder="Phone"
                                value={field.value?.value || ""}
                                onChange={(phoneObj) => field.onChange(phoneObj)}
                                containerClass={`z-[1] !rounded-2xl ${errors.phone ? "border-red-500 border-[1px]" : ""
                                    }`}
                                inputClass="!py-4 !pl-4 placeholder:font-inter placeholder:text-grey-30"
                                iconComponent={<ChevronUp size={18} className="mr-2 mt-1" />}
                            />
                        </div>
                    )}
                />
                {errors.phone && (
                    <p className="text-red-500 text-sm">{errors.phone.message as string}</p>
                )}
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Email Address <span className="text-grey-40">(required)</span>
                </label>
                <input
                    type="text"
                    placeholder="Email Address"
                    {...register("email", {
                        required: "Please enter a valid email address.",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email address",
                        },
                    })}
                    className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter placeholder:text-grey-30 ${errors.email ? "border-red-500" : "border-[#CCCCCC]"
                        }`}
                    disabled={isSubmitting}
                />
                {errors.email && (
                    <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
            </div>

            {/* Store Address Line 1 */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Store Address line 1 <span className="text-grey-40">(required)</span>
                </label>
                <input
                    type="text"
                    placeholder="Address"
                    {...register("address_line1", {
                        required: "Store Address is required. Please fill in this field to continue.",
                    })}
                    className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter placeholder:text-grey-30 ${errors.address_line1 ? "border-red-500" : "border-[#CCCCCC]"
                        }`}
                    disabled={isSubmitting}
                />
                {errors.address_line1 && (
                    <p className="text-red-500 text-sm">{errors.address_line1.message}</p>
                )}
            </div>

            {/* Store Address Line 2 (Optional) */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Store Address line 2 <span className="text-grey-40">(Optional)</span>
                </label>
                <input
                    type="text"
                    placeholder="Address"
                    {...register("address_line2")}
                    className="border-[1px] rounded-lg p-4 outline-none placeholder:font-inter placeholder:text-grey-30 border-[#CCCCCC]"
                    disabled={isSubmitting}
                />
            </div>

            {/* City/Town */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    City/Town <span className="text-grey-40">(Required)</span>
                </label>
                <input
                    type="text"
                    placeholder="City/Town"
                    {...register("city", {
                        required: "City/Town is required. Please fill in this field to continue.",
                    })}
                    className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter placeholder:text-grey-30 ${errors.city ? "border-red-500" : "border-[#CCCCCC]"
                        }`}
                    disabled={isSubmitting}
                />
                {errors.city && (
                    <p className="text-red-500 text-sm">{errors.city.message}</p>
                )}
            </div>

            {/* Postcode */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Postcode <span className="text-grey-40">(required)</span>
                </label>
                <input
                    type="text"
                    placeholder="Postcode"
                    {...register("postcode", {
                        required: "Postcode is required. Please fill in this field to continue.",
                    })}
                    className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter placeholder:text-grey-30 ${errors.postcode ? "border-red-500" : "border-[#CCCCCC]"
                        }`}
                    disabled={isSubmitting}
                />
                {errors.postcode && (
                    <p className="text-red-500 text-sm">{errors.postcode.message}</p>
                )}
            </div>

            {/* Current Wholesalers / Suppliers (Optional) */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Current Wholesalers / Suppliers <span className="text-grey-40">(Optional)</span>
                </label>
                <input
                    type="text"
                    placeholder="Current Wholesalers / Suppliers"
                    {...register("current_wholesalers")}
                    className="border-[1px] rounded-lg p-4 outline-none placeholder:font-inter placeholder:text-grey-30 border-[#CCCCCC]"
                    disabled={isSubmitting}
                />
            </div>

            {/* How Did You Hear About Us? */}
            <div className="flex flex-col gap-y-2 relative z-10">
                <label className="text-grey-60 font-inter text-sm">
                    How Did You Hear About Us? <span className="text-grey-40">(Required)</span>
                </label>
                <Controller
                    control={control}
                    name="hear_about_us"
                    rules={{ required: "Please select an option." }}
                    render={({ field }) => (
                        <div className={`relative z-10 ${isSubmitting ? "pointer-events-none opacity-50" : ""}`}>
                            <Dropdown
                                {...field}
                                value={field.value}
                                onChange={field.onChange}
                                options={HearAboutUsOpt}
                                placeholder="Select"
                            />
                        </div>
                    )}
                />
                {errors.hear_about_us && (
                    <p className="text-red-500 text-sm">{errors.hear_about_us.message}</p>
                )}
            </div>

            {/* Submit Button */}
            <div className="relative z-0">
                <Button
                    title={isSubmitting ? "Submitting..." : "REGISTER AS A RETAILER"}
                    className="w-fit"
                    darkBtn
                    normalButton
                    type="submit"
                />
            </div>
        </form>
    );
}