"use client";

import React from "react";
import Typography from "../typography";
import { Download, Eye } from "lucide-react";

interface ModernSlaveryActData {
    title: string;
    reports: Array<{
        title: string;
        file: {
            url: string;
        }
    }>
}

interface ModernSlaveryActProps {
    data: ModernSlaveryActData;
}

const ModernSlaveryActStatement: React.FC<ModernSlaveryActProps> = ({ data }) => {
    const handleView = (url: string) => {
        window.open(url, '_blank');
    };

    const handleDownload = (url: string, title: string) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = `${title}.pdf`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    return (
        <>
            <div className="w-full lg:w-[80%] lg:mx-auto">
                <Typography variant="body-l-bold">{data.title}</Typography>

                <div className=" mt-6">
                    {data.reports.map((report, index) => (
                        <div
                            key={index}
                            className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-0 justify-between py-4 lg:py-6 px-0 border-b border-[var(--color-violet-5)] last:border-b-0"
                        >
                            <Typography variant="body-m">{report.title}</Typography>

                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => handleView(report.file.url)}
                                    className="flex items-center gap-2 text-[var(--color-violet-80)] hover:text-[var(--color-violet-100)] cursor-pointer transition-colors text-body-m"
                                    aria-label={`View ${report.title}`}
                                >
                                    <span>View</span>
                                    <Eye className="w-4 h-4 lg:w-5 lg:h-5" />
                                </button>

                                <button
                                    onClick={() => handleDownload(report.file.url, report.title)}
                                    className="flex items-center gap-2 text-[var(--color-violet-80)] hover:text-[var(--color-violet-100)] cursor-pointer transition-colors text-body-m"
                                    aria-label={`Download ${report.title}`}
                                >
                                    <span>Download</span>
                                    <Download className="w-4 h-4 lg:w-5 lg:h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default ModernSlaveryActStatement;