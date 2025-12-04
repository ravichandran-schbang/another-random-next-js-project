"use client";

import React from "react";
import Typography from "../typography";

interface PrivacyPolicyData {
    description: string;
}

interface PrivacyPolicyContentProps {
    data: PrivacyPolicyData;
}

const PrivacyPolicyContent: React.FC<PrivacyPolicyContentProps> = ({ data }) => {

    return (
        <>
            <div className="w-full lg:w-[80%] lg:mx-auto">
                {/* header  */}
                <div className="border-b border-[var(--color-violet-10)] mb-7 lg:mb-12">
                    <Typography variant="h2-m" className="mb-2.5 lg:mb-3.5">Privacy Policy</Typography>
                    <Typography variant="body-m" className="mb-7 lg:mb-12">Last updated on January 1, 2025</Typography>
                </div>

                <div
                    className="PolicyContent"
                    dangerouslySetInnerHTML={{ __html: data.description }}
                />
            </div>
            <style jsx>{
                `
                    .PolicyContent :global(h4) {
                        font-family: var(--font-inter);
                        font-size: 16px;
                        font-style: normal;
                        font-weight: 600;
                        line-height: 160%; 
                        color: var(--color-grey-60)
                    }

                    .PolicyContent :global(p) {
                        font-family: var(--font-inter);
                        font-size: 16px;
                        font-style: normal;
                        font-weight: 400;
                        line-height: 160%; 
                        color: var(--color-grey-60)
                    }
                    .PolicyContent :global(ul) {
                        padding-left: 30px;
                        margin-top: 10px;
                        list-style-type: disc;
                    }
                    .PolicyContent :global(li) {
                        font-family: var(--font-inter);
                        font-size: 16px;
                        font-style: normal;
                        font-weight: 400;
                        line-height: 160%; 
                        color: var(--color-grey-60);
                    }
                `
            }</style>
        </>
    )
};

export default PrivacyPolicyContent;