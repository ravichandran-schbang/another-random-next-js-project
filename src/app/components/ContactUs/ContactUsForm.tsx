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
    first_name: string;
    last_name: string;
    email: string;
    phone: PhoneType;
    enquiry_type: SingleValue<OptionType>;
    message: string;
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
            first_name: "",
            last_name: "",
            phone: { country: "", value: "", code: "", dialCode: "", valueWithoutPlus: "" },
            email: "",
            enquiry_type: null,
            message: "",
        },
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useRouter();

    const EnquiryType: OptionType[] = [
        { value: "", label: "Select" },
        { value: "retailer_enquiry", label: "Retailer Enquiry" },
        { value: "supplier_enquiry", label: "Supplier Enquiry" },
        { value: "Accounts_billing", label: "Accounts / Billing" },
        { value: "career", label: "Careers" },
        { value: "other", label: "Other" },

    ];


    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);

        try {

            const formData = new FormData();

            formData.append("first_name", data?.first_name);
            formData.append("last_name", data?.last_name);
            formData.append("phone_number", data?.phone?.value);
            formData.append("email_address", data?.email);
            formData.append("enquiry_type", data?.enquiry_type?.value || "");
            formData.append("message", data?.message || "");


            const response = await fetch("/api/ContactUsForm", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (result.success) {
                toast.success("Form submitted successfully!");
                reset();
                navigate.push("/thank-you?from=contact-us&submitted=true");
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
            id="supplier_form"
            onSubmit={handleSubmit(onSubmit)}
        >
            <div className="flex flex-col lg:flex-row gap-3.5">
                {/* First Name */}
                <div className="flex flex-col w-full gap-y-2">
                    <label className="text-grey-60 font-inter text-sm">First Name (required)</label>
                    <input
                        type="text"
                        placeholder="Enter your First Name"
                        {...register("first_name", {
                            required: "This field is required",
                        })}
                        className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter ${errors.first_name ? "border-red-500" : "border-[#CCCCCC]"
                            }`}
                        disabled={isSubmitting}
                    />
                    {errors.first_name && (
                        <p className="text-red-500 text-sm">{errors.first_name.message}</p>
                    )}
                </div>

                {/* Last Name */}
                <div className="flex flex-col w-full gap-y-2">
                    <label className="text-grey-60 font-inter text-sm">
                        Last Name
                    </label>
                    <input
                        type="text"
                        placeholder="Last Name"
                        {...register("last_name", {
                            required: "This field is required",
                        })}
                        className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter ${errors.last_name ? "border-red-500" : "border-[#CCCCCC]"
                            }`}
                        disabled={isSubmitting}
                    />
                    {errors.last_name && (
                        <p className="text-red-500 text-sm">
                            {errors.last_name.message}
                        </p>
                    )}
                </div>
            </div>
            {/* Email */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">Email Address (required)</label>
                <input
                    type="text"
                    placeholder="For all supplier correspondence"
                    {...register("email", {
                        required: "This field is required. Please enter a valid email address.",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email address",
                        },
                    })}
                    className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter ${errors.email ? "border-red-500" : "border-[#CCCCCC]"
                        }`}
                    disabled={isSubmitting}
                />
                {errors.email && (
                    <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">Phone Number (required)</label>
                <Controller
                    control={control}
                    name="phone"
                    rules={{
                        validate: (value) => {
                            if (!value?.value || value.value.trim() === "") {
                                return "Please enter a valid phone number.";
                            }
                            return true;
                        }
                    }}
                    render={({ field }) => (
                        <div className={isSubmitting ? "pointer-events-none opacity-50" : ""}>
                            <PhoneInput
                                {...field}
                                country="US"
                                placeholder="Add your phone"
                                value={field.value?.value || ""}
                                onChange={(phoneObj) => field.onChange(phoneObj)}
                                containerClass={`z-[1] !rounded-2xl ${errors.phone ? "border-red-500 border-[1px]" : ""
                                    }`}
                                inputClass="!py-4 !pl-4 placeholder:font-inter"
                                iconComponent={<ChevronUp size={18} className="mr-2 mt-1" />}
                            />
                        </div>
                    )}
                />
                {errors.phone && (
                    <p className="text-red-500 text-sm">
                        {errors.phone.message as string}
                    </p>
                )}
            </div>

            {/* Position */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Enquiry Type (required)
                </label>
                <Controller
                    control={control}
                    name="enquiry_type"
                    rules={{
                        required: "Select a Enquiry Type",
                        validate: (value) => {
                            if (!value || !value.value || value.value === "") {
                                return "Please select one Enquiry Type to continue.";
                            }
                            return true;
                        }
                    }}
                    render={({ field }) => (
                        <div className={isSubmitting ? "pointer-events-none opacity-50" : ""}>
                            <Dropdown
                                {...field}
                                value={field.value}
                                onChange={field.onChange}
                                options={EnquiryType}
                                placeholder="Select"
                            />
                        </div>
                    )}
                />
                {errors.enquiry_type && (
                    <p className="text-red-500 text-sm">
                        {errors.enquiry_type.message}
                    </p>
                )}
            </div>


            {/* Message */}
            <div>
                <label className="block text-sm text-gray-600 mb-2">
                    Message / Cover Note
                </label>
                <textarea
                    placeholder="Why you'd like to work with us, what you bring to the role, etc."
                    {...register("message")}
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg p-4 outline-none resize-none"
                    disabled={isSubmitting}
                />
            </div>
            <Button
                title={isSubmitting ? "Submitting..." : "Submit Application"}
                className="w-full"
                darkBtn
                normalButton
                type="submit"
            />
            {isSubmitting && (
                <p className="text-center text-sm text-red-500">
                    Something went wrong while submitting. Please check your connection and try again.
                </p>
            )}
        </form>
    );
}