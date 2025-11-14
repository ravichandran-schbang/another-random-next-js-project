"use client";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Dropdown from "../Dropdown";
import { PhoneInput } from "react-simple-phone-input";
import "react-simple-phone-input/dist/style.css";
import { ChevronUp, Trash2 } from "lucide-react";
import Button from "../ui/buttonAnimation";
import Typography from "../typography";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { SingleValue } from "react-select";
import Image from "next/image";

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
    position: SingleValue<OptionType>;
    preferred_location: SingleValue<OptionType>;
    JobCV?: FileList;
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
            position: null,
            preferred_location: null,
        },
    });
    const [JobCV, setJobCV] = useState<File[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useRouter();
    const [cvError, setCvError] = useState<string>("");

    const productOptions: OptionType[] = [
        { value: "", label: "Select" },
        { value: "warehouse_operative", label: "Warehouse Operative" },
        { value: "head_office", label: "Head Office" },

    ];

    const preferred_location: OptionType[] = [
        { value: "", label: "Select Region" },
        { value: "open_all_depot", label: "Open to all depot locations" },
        { value: "barking", label: "Barking" },
        { value: "birmingham", label: "Birmingham" },
        { value: "croydon", label: "Croydon" },
        { value: "enfield", label: "Enfield" },
        { value: "hayes", label: "Hayes" },
        { value: "leicester", label: "Leicester" },
    ];

    const removeJobCV = (item: File) => {
        const filteredData = JobCV.filter((file) => file !== item);
        setJobCV(filteredData);
        if (filteredData.length === 0) {
            setCvError("Please upload a file to continue.");
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return "0 bytes";

        const k = 1024;
        const sizes = ["bytes", "kb", "mb", "gb"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };

    const validateFiles = (files: File[]) => {
        const acceptedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];
        const MAX_FILE_SIZE = 5 * 1024 * 1024;

        const oversizedFiles = files.filter((file) => file.size > MAX_FILE_SIZE);

        // check size
        if (oversizedFiles.length > 0) {
            const errorMsg = oversizedFiles.length === 1
                ? "The file size is too large. Please upload a file <5MB in size."
                : `${oversizedFiles.length} files exceed 5MB limit. Please upload files less than 5MB`;
            setCvError(errorMsg);
            return false;
        }

        // invalid file types
        const invalidFiles = files.filter(
            (file) => !acceptedTypes.includes(file.type)
        );

        if (invalidFiles.length > 0) {
            setCvError("This file type isn't supported. Please upload files in one of the supported formats (PDF or DOCX)");
            return false;
        }

        return true;
    };

    const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e?.target?.files;
        if (!files || files.length === 0) return;

        const fileArray = Array.from(files);
        if (validateFiles(fileArray)) {
            setJobCV([...JobCV, ...fileArray]);
            setCvError("");
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (!files || files.length === 0) return;

        const fileArray = Array.from(files);
        if (validateFiles(fileArray)) {
            setJobCV([...JobCV, ...fileArray]);
            setCvError("");
        }
    };

    const onSubmit = async (data: FormData) => {
        if (JobCV.length === 0) {
            setCvError("Please upload a file to continue.");
            return;
        }

        setIsSubmitting(true);

        try {

            const formData = new FormData();

            formData.append("first_name", data?.first_name);
            formData.append("last_name", data?.last_name);
            formData.append("phone_number", data?.phone?.value);
            formData.append("email_address", data?.email);
            formData.append("interested_position", data?.position?.value || "");
            formData.append("location", data?.preferred_location?.value || "");
            formData.append("message", data?.message || "");

            // Append files
            JobCV.forEach((file) => {
                formData.append("cv", file);
            });

            const response = await fetch("/api/jobApplicationForm", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (result.success) {
                toast.success("Form submitted successfully!");
                reset();
                setJobCV([]);
                sessionStorage.setItem('formPage', '/job-application');
                navigate.push("/thank-you");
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
                    Position You're Interested In (required)
                </label>
                <Controller
                    control={control}
                    name="position"
                    rules={{
                        required: "Select a position",
                        validate: (value) => {
                            if (!value || !value.value || value.value === "") {
                                return "Please select one option to continue.";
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
                                options={productOptions}
                                placeholder="Select"
                            />
                        </div>
                    )}
                />
                {errors.position && (
                    <p className="text-red-500 text-sm">
                        {errors.position.message}
                    </p>
                )}
            </div>

            {/* Preferred locations */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Preferred locations (required)
                </label>
                <Controller
                    control={control}
                    name="preferred_location"
                    rules={{
                        required: "Preferred Location is required",
                        validate: (value) => {
                            if (!value || !value.value || value.value === "") {
                                return "Please select one option to continue.";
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
                                options={preferred_location}
                                placeholder="Select"
                            />
                        </div>
                    )}
                />
                {errors.preferred_location && (
                    <p className="text-red-500 text-sm">{errors.preferred_location.message}</p>
                )}
            </div>

            {/* Your CV (required) */}
            <div className="flex flex-col gap-y-2">
                <label className="text-grey-60 font-inter text-sm">
                    Upload Your CV (required)
                </label>
                <div
                    className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center mt-2 cursor-pointer relative transition-colors ${isDragging
                        ? "border-violet-500 bg-violet-50"
                        : "border-violet-10 bg-white"
                        } ${isSubmitting ? "opacity-50 pointer-events-none" : ""}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <Image
                        src="/images/icons/CloudArrowUp.svg"
                        alt="cloud"
                        width={24}
                        height={24}
                        className="mb-2"
                    />
                    <p className="text-sm font-inter">Drop your files here or browse</p>
                    <p className="text-[10px] text-grey-20 font-inter">
                        Files supported: PDF/Docx
                    </p>
                    <p className="text-[10px] text-grey-20 font-inter">
                        Max file size: 5MB
                    </p>
                    <input
                        type="file"
                        accept=" application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        {...register("JobCV")}
                        className="absolute top-0 left-0 w-full h-full cursor-pointer opacity-0"
                        title=""
                        onChange={(e) => handleFiles(e)}
                        disabled={isSubmitting}
                    />
                </div>
                {cvError && (
                    <div className="text-red-500 text-sm space-y-1">
                        {cvError.split('\n').map((line, idx) => (
                            <p key={idx}>{line}</p>
                        ))}
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {JobCV?.length > 0 &&
                        JobCV?.map((item, index) => (
                            <div
                                key={"product_" + index}
                                className="border-[1px] border-grey-10 p-2 rounded-lg flex justify-between items-center"
                            >
                                <div className="flex items-center gap-x-2 w-[60%]">
                                    <div className="uppercase w-10 h-10 flex justify-center items-center bg-grey-5 rounded-lg py-[10px] px-2 text-[10px] text-grey-60 border-[1px] border-grey-10">
                                        {item?.name?.split(".").pop()}
                                    </div>
                                    <div>
                                        <Typography variant="body-s" className="text-[14px] font-semibold line-clamp-1 overflow-hidden h-[80%]">
                                            {item?.name}
                                        </Typography>
                                        <p className="text-[10px] text-grey-60 uppercase">
                                            {formatFileSize(item?.size)}
                                        </p>
                                    </div>
                                </div>

                                <div
                                    className={`cursor-pointer ${isSubmitting ? "pointer-events-none opacity-50" : ""}`}
                                    onClick={() => removeJobCV(item)}
                                >
                                    <Trash2 size={20} />
                                </div>
                            </div>
                        ))}
                </div>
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