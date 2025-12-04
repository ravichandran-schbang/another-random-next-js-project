import React from "react";
import { getDataBySlug } from "@/utils/page.fetch";
import PrivacyPolicyContent from "../components/PrivacyPolicy/privacyPolicyContent";

export default async function PrivacyPolicypage() {
    const data = await getDataBySlug("/page/by-slug/privacy-policy")

    const { section_one } = data;

    return (
        <>
            <div className="custom-container mx-auto mt-[120px] lg:mt-[160px] mb-[80px] lg:mb-[120px]">
                <PrivacyPolicyContent data={section_one} />
            </div>
        </>
    )
}