"use client";

import React, { Dispatch, SetStateAction, useEffect } from "react";
import { DropzoneOptions, FileWithPath, useDropzone } from "react-dropzone";
import { MdOutlineFileUpload } from "react-icons/md";
import { FaRegFilePdf, FaRegImage } from "react-icons/fa6";

interface Props {
    options: DropzoneOptions;
    setFiles:Dispatch<SetStateAction<null|readonly FileWithPath[]>>
}

export default function DragAndDrop({ options, setFiles }: Props) {
    const { acceptedFiles, getRootProps, getInputProps } = useDropzone({
        ...options,
    });

    useEffect(
      ()=>{
        if(acceptedFiles.length !== 0)setFiles(acceptedFiles) 
      },[acceptedFiles,setFiles]
    )
    

    return (
        <section className=" bg-gray-100 rounded-sm">
            <div {...getRootProps()} className="bg-gray-200 p-5 flex flex-col border-dashed border-2 border-gray-400  items-center justify-center">
                <input {...getInputProps()} />
                <MdOutlineFileUpload size={50} className="text-gray-400" />

                <p className="font-bold text-gray-500   ">Subir Archivos</p>
            </div>
            {!(acceptedFiles.length === 0) && (
                <aside>
                    <h4 className="font-semibold text-gray-700">Archivos Subidos:</h4>

                    {acceptedFiles.map((file) => (
                        <div key={file.path} className="flex gap-2 items-center ">
                            {file.type === "application/pdf" && <FaRegFilePdf size={25} className="text-gray-700" />}
                            {file.type.match("image")&& <FaRegImage size={20} className="text-gray-700"  />}
                            <span className="max-w-[85%] overflow-clip">{file.name}</span>
                        </div>
                    ))}
                </aside>
            )}
            
        </section>
    );
}
