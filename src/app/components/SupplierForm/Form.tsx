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
import { MultiValue, SingleValue } from "react-select";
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
  company_name: string;
  contact_person: string;
  phone: PhoneType;
  email: string;
  productCategories: MultiValue<OptionType>;
  distCoverage: SingleValue<OptionType>;
  prodCatalogue?: FileList;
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
      company_name: "",
      contact_person: "",
      phone: { country: "", value: "", code: "", dialCode: "", valueWithoutPlus: "" },
      email: "",
      productCategories: [],
      distCoverage: null,
    },
  });
  const [prodCatalogue, setprodCatalogue] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useRouter();

  const productOptions: OptionType[] = [
    { value: "Beverages", label: "Beverages" },
    { value: "Snacks", label: "Snacks" },
    { value: "Frozen", label: "Frozen" },
    { value: "Household", label: "Household" },
    { value: "Personal Care", label: "Personal Care" },
    { value: "Other", label: "Other" },
  ];

  const distCoverageOptions: OptionType[] = [
    { value: "Local", label: "Local" },
    { value: "Regional", label: "Regional" },
    { value: "Nationwide", label: "Nationwide" },
    { value: "International", label: "International" },
  ];

  const removeProdCatalogue = (item: File) => {
    const filteredData = prodCatalogue.filter((file) => file !== item);
    setprodCatalogue(filteredData);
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
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/pdf",
      "application/vnd.ms-excel",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    const MAX_FILE_SIZE = 20 * 1024 * 1024;

    const oversizedFiles = files.filter((file) => file.size > MAX_FILE_SIZE);

    // check size
    if (oversizedFiles.length > 0) {
      if (oversizedFiles?.length === 1) {
        toast.error(`Please upload a file less than 20MB`);
      } else {
        toast.error(
          `${oversizedFiles?.length} files exceed 20MB limit. Please upload files less than 20MB`
        );
      }
      return false;
    }

    // invalid file types
    const invalidFiles = files.filter(
      (file) => !acceptedTypes.includes(file.type)
    );

    if (invalidFiles?.length > 0) {
      toast.error("File format not supported");
      return false;
    }

    return true;
  };

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e?.target?.files;
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    if (validateFiles(fileArray)) {
      setprodCatalogue([...prodCatalogue, ...fileArray]);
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
      setprodCatalogue([...prodCatalogue, ...fileArray]);
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      const productCategoryValues =
        data.productCategories?.map((category) => category.value) || [];

      const formData = new FormData();

      formData.append("company_name", data?.company_name);
      formData.append("contact_person", data?.contact_person);
      formData.append("phone_number", data?.phone?.value);
      formData.append("email_address", data?.email);
      formData.append("distribution_coverage", data?.distCoverage?.value || "");
      formData.append(
        "product_categories",
        JSON.stringify(productCategoryValues)
      );

      // Append files
      prodCatalogue.forEach((file) => {
        formData.append("product_catalogue", file);
      });

      const response = await fetch("/api/SupplierForm", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Form submitted successfully!");
        reset();
        setprodCatalogue([]);
        navigate.push("/thank-you?from=supplier-form&submitted=true");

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
      {/* Company Name */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter text-sm">Company Name</label>
        <input
          type="text"
          placeholder="Enter your registered business name"
          {...register("company_name", {
            required: "Company Name is required.Please fill in this field to continue.",
          })}
          className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter ${errors.company_name ? "border-red-500" : "border-[#CCCCCC]"
            }`}
          disabled={isSubmitting}
        />
        {errors.company_name && (
          <p className="text-red-500 text-sm">{errors.company_name.message}</p>
        )}
      </div>

      {/* Contact Person */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter text-sm">
          Contact Person
        </label>
        <input
          type="text"
          placeholder="Full Name"
          {...register("contact_person", {
            required: "Contact Person is required.Please fill in this field to continue.",
          })}
          className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter ${errors.contact_person ? "border-red-500" : "border-[#CCCCCC]"
            }`}
          disabled={isSubmitting}
        />
        {errors.contact_person && (
          <p className="text-red-500 text-sm">
            {errors.contact_person.message}
          </p>
        )}
      </div>

      {/* Phone Number */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter text-sm">Phone Number</label>
        <Controller
          control={control}
          name="phone"
          rules={{ required: "Please enter a valid phone number." }}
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

      {/* Email */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter text-sm">Email Address</label>
        <input
          type="text"
          placeholder="For all supplier correspondence"
          {...register("email", {
            required: "Please enter a valid email address.",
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

      {/* Product Categories */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter text-sm">
          Product Categories
        </label>
        <Controller
          control={control}
          name="productCategories"
          rules={{ required: "Select at least one category" }}
          render={({ field }) => (
            <div className={isSubmitting ? "pointer-events-none opacity-50" : ""}>
              <Dropdown
                {...field}
                value={field.value}
                onChange={field.onChange}
                options={productOptions}
                isMulti
                placeholder="Select all that apply"
              />
            </div>
          )}
        />
        {errors.productCategories && (
          <p className="text-red-500 text-sm">
            {errors.productCategories.message}
          </p>
        )}
      </div>

      {/* Distribution Coverage */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter text-sm">
          Distribution Coverage
        </label>
        <Controller
          control={control}
          name="distCoverage"
          rules={{ required: "Distribution coverage is required" }}
          render={({ field }) => (
            <div className={isSubmitting ? "pointer-events-none opacity-50" : ""}>
              <Dropdown
                {...field}
                value={field.value}
                onChange={field.onChange}
                options={distCoverageOptions}
                placeholder="Select"
              />
            </div>
          )}
        />
        {errors.distCoverage && (
          <p className="text-red-500 text-sm">{errors.distCoverage.message}</p>
        )}
      </div>

      {/* Product Catalogue (Optional) */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter text-sm">
          Upload Product Catalogue (Optional)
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
            Files supported: PDFs, XLSX, DOCX
          </p>
          <p className="text-[10px] text-grey-20 font-inter">
            Max file size: 20MB
          </p>
          <input
            type="file"
            multiple
            accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/pdf, application/vnd.ms-excel, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            {...register("prodCatalogue")}
            className="absolute top-0 left-0 w-full h-full cursor-pointer opacity-0"
            title=""
            onChange={(e) => handleFiles(e)}
            disabled={isSubmitting}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prodCatalogue?.length > 0 &&
            prodCatalogue?.map((item, index) => (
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
                  onClick={() => removeProdCatalogue(item)}
                >
                  <Trash2 size={20} />
                </div>
              </div>
            ))}
        </div>
      </div>

      <Button
        title={isSubmitting ? "Submitting..." : "Submit Application"}
        className="w-full"
        darkBtn
        normalButton
        type="submit"
      />
    </form>
  );
}