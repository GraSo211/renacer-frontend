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
        <section>
            <div
                {...getRootProps()}
                className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-cream-300 bg-cream-100 p-5 text-center transition-colors hover:border-amber-400/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
                <input {...getInputProps()} aria-label="Subir archivo de comprobante" />
                <MdOutlineFileUpload size={24} className="mb-1 text-ink-soft" aria-hidden="true" />

                <p className="text-sm font-medium text-ink">Elegí un archivo</p>
                <p className="text-xs text-ink-soft">o arrastralo hasta acá</p>
            </div>
            {!(acceptedFiles.length === 0) && (
                <aside className="mt-3">
                    <h4 className="sr-only">Archivo elegido</h4>

                    {acceptedFiles.map((file) => (
                        <div key={file.path} className="flex items-center gap-2 text-sm text-ink">
                            {file.type === "application/pdf" && <FaRegFilePdf size={16} className="shrink-0 text-ink-soft" aria-hidden="true" />}
                            {file.type.match("image") && <FaRegImage size={16} className="shrink-0 text-ink-soft" aria-hidden="true" />}
                            <span className="truncate">{file.name}</span>
                        </div>
                    ))}
                </aside>
            )}
        </section>
    );
}
