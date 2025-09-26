"use client";
import React from "react";
import { useForm, Controller } from "react-hook-form";
import Dropdown from "../Dropdown";
import { PhoneInput } from "react-simple-phone-input";
import "react-simple-phone-input/dist/style.css";
import { ChevronUp } from "lucide-react";
import Button from "../ui/buttonAnimation";

type OptionType = {
  value: string;
  label: string;
};

type FormData = {
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  productCategories: OptionType[] | null;
  distCoverage: OptionType | null;
  prodCatalogue?: FileList;
};

export default function Form() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      company_name: "",
      contact_person: "",
      phone: "",
      email: "",
      productCategories: null,
      distCoverage: null,
    },
  });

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

  const onSubmit = (data: FormData) => {
    console.log("Form Data:", data);
  };

  return (
    <form
      className="flex flex-col gap-y-[30px] w-[55%]"
      id="supplier_form"
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* Company Name */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter">Company Name</label>
        <input
          type="text"
          placeholder="Enter your registered business name"
          {...register("company_name", {
            required: "Company Name is required",
          })}
          className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter ${
            errors.company_name ? "border-red-500" : "border-[#CCCCCC]"
          }`}
        />
        {errors.company_name && (
          <p className="text-red-500 text-sm">{errors.company_name.message}</p>
        )}
      </div>

      {/* Contact Person */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter">Contact Person</label>
        <input
          type="text"
          placeholder="Full Name"
          {...register("contact_person", {
            required: "Contact Person is required",
          })}
          className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter ${
            errors.contact_person ? "border-red-500" : "border-[#CCCCCC]"
          }`}
        />
        {errors.contact_person && (
          <p className="text-red-500 text-sm">
            {errors.contact_person.message}
          </p>
        )}
      </div>

      {/* Phone Number */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter">Phone Number</label>
        <Controller
          control={control}
          name="phone"
          rules={{ required: "Phone Number is required" }}
          render={({ field }) => (
            <PhoneInput
              {...field}
              country="US"
              placeholder="Add your phone"
              containerClass={`z-[1] !rounded-2xl ${
                errors.phone ? "border-red-500 border-[1px]" : ""
              }`}
              inputClass="!py-4 !pl-4 placeholder:font-inter"
              iconComponent={<ChevronUp size={18} className="mr-2 mt-1" />}
            />
          )}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm">{errors.phone.message}</p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter">Email Address</label>
        <input
          type="text"
          placeholder="For all supplier correspondence"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
          className={`border-[1px] rounded-lg p-4 outline-none placeholder:font-inter ${
            errors.email ? "border-red-500" : "border-[#CCCCCC]"
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* Product Categories */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter">Product Categories</label>
        <Controller
          control={control}
          name="productCategories"
          rules={{ required: "Select at least one category" }}
          render={({ field }) => (
            <Dropdown
              {...field}
              value={field.value}
              onChange={(data: OptionType[] | null) => field.onChange(data)}
              options={productOptions}
              isMulti
              placeholder="Select all that apply"
            />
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
        <label className="text-grey-60 font-inter">Distribution Coverage</label>
        <Controller
          control={control}
          name="distCoverage"
          rules={{ required: "Distribution coverage is required" }}
          render={({ field }) => (
            <Dropdown
              {...field}
              value={field.value}
              onChange={(data: OptionType | null) => field.onChange(data)}
              options={distCoverageOptions}
              placeholder="Select"
            />
          )}
        />
        {errors.distCoverage && (
          <p className="text-red-500 text-sm">{errors.distCoverage.message}</p>
        )}
      </div>

      {/* Product Catalogue (Optional) */}
      <div className="flex flex-col gap-y-2">
        <label className="text-grey-60 font-inter">
          Upload Product Catalogue (Optional)
        </label>
        <div className="border-2 border-dashed border-violet-10 rounded-lg p-6 flex flex-col items-center mt-2 cursor-pointer relative">
          <img
            src="/images/icons/CloudArrowUp.svg"
            alt="cloud"
            className="mb-2 w-6 h-6"
          />
          <p className="text-sm font-inter">Drop your files here or browse</p>
          <p className="text-[10px] text-grey-20 font-inter">
            Files supported: PDFs, XLSX, Images
          </p>
          <p className="text-[10px] text-grey-20 font-inter">
            Max file size: 5MB
          </p>
          <input
            type="file"
            accept=".xlsx, .pdf, .png, .jpeg, .jpg"
            {...register("prodCatalogue")}
            className="absolute top-0 left-0 w-full h-full cursor-pointer opacity-0"
          />
        </div>
      </div>

      <Button
        title="Submit Application"
        className="w-full"
        darkBtn
        normalButton
      />
    </form>
  );
}
