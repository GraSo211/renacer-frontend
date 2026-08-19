"use client";

import React, { Dispatch, SetStateAction, useEffect } from "react";
import { DropzoneOptions, FileWithPath, useDropzone } from "react-dropzone";
import { MdOutlineFileUpload } from "react-icons/md";
import { FaRegFilePdf, FaRegImage } from "react-icons/fa6";

interface Props {
    options: DropzoneOptions;
    setFiles: Dispatch<SetStateAction<null | readonly FileWithPath[]>>;
}

export default function DragAndDrop({ options, setFiles }: Props) {
    const { acceptedFiles, getRootProps, getInputProps } = useDropzone({
        ...options,
    });

    useEffect(() => {
        if (acceptedFiles.length !== 0) setFiles(acceptedFiles);
    }, [acceptedFiles, setFiles]);

    return (
        <section className="bg-cream-100 rounded-lg">
            <div
                {...getRootProps()}
                className="bg-cream-100 p-5 flex flex-col border-dashed border-2 border-amber-300 items-center justify-center rounded-lg cursor-pointer hover:bg-cream-200 transition-colors focus-visible:outline-3 focus-visible:outline-amber-400"
            >
                <input {...getInputProps()} aria-label="Subir archivo de comprobante" />
                <MdOutlineFileUpload size={50} className="text-amber-500" aria-hidden="true" />

                <p className="font-bold text-ink-soft">Subir Archivos</p>
                <p className="text-xs text-ink-soft/70">Arrastrá un archivo o hacé clic para seleccionarlo</p>
            </div>
            {!(acceptedFiles.length === 0) && (
                <aside className="mt-2">
                    <h4 className="font-semibold text-ink">Archivos Subidos:</h4>

                    {acceptedFiles.map((file) => (
                        <div key={file.path} className="flex gap-2 items-center text-ink-soft">
                            {file.type === "application/pdf" && <FaRegFilePdf size={25} className="text-terracotta-600" aria-hidden="true" />}
                            {file.type.match("image") && <FaRegImage size={20} className="text-amber-600" aria-hidden="true" />}
                            <span className="max-w-[85%] overflow-clip">{file.name}</span>
                        </div>
                    ))}
                </aside>
            )}
        </section>
    );
}
