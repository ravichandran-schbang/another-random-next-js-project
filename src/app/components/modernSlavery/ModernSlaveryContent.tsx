import React from "react";
import Typography from "../typography";

interface ModernSlaveryData {
    title: string;
    description: string;
}

interface ModernSlaveryProps {
    data: ModernSlaveryData;
}

const ModernSlaveryContent: React.FC<ModernSlaveryProps> = ({ data }) => {
    return (
        <>
            <div className="w-full lg:w-[80%] lg:mx-auto">
                <Typography variant="h2-m" className="mb-5 capitalize">{data.title}</Typography>

                <Typography variant="body-m" className="text-[var(--color-grey-60)]" dangerouslySetInnerHTML={{ __html: data.description }} />
            </div>
        </>
    )
}

export default ModernSlaveryContent;