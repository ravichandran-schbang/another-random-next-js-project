import React from "react";
import Select, { StylesConfig } from "react-select";

type OptionType = {
  value: string;
  label: string;
};

export default function Dropdown({
  value,
  onChange,
  isMulti,
  options,
  placeholder,
}: any) {
  const styles: StylesConfig<OptionType, false> = {
    //option
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused
        ? "#f3edf8" // 👈 your custom hover color
        : "transparent",
      color: "#000", // text color
      "&:hover": {
        cursor: "pointer",
      },
      borderBottom: "1px solid #f3edf8",
    }),
    control: (provided) => ({
      ...provided,
      boxShadow: "none",
      borderColor: "#CCCCCC",
      "&:hover": {
        borderColor: "none",
      },
      padding: 0,
      minHeight: "auto",
      borderRadius: 8,
    }),
    valueContainer: (provided) => ({
      ...provided,
      padding: 12,
      paddingInline: 16,
    }),
    //chips
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: "#f3edf8", // ✅ chip background
      borderRadius: "4px",
      padding: "2px",
    }),
    placeholder: (provided) => ({
      ...provided,
      fontFamily: "inter",
    }),
  };

  return (
    <Select
      styles={styles}
      value={value}
      onChange={onChange}
      options={options}
      isMulti={isMulti}
      placeholder={placeholder}
    />
  );
}
