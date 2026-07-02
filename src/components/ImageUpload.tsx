import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Upload, Image as ImageIcon } from "lucide-react";

interface ImageUploadProps {
  onImageSelect: (file: File, preview: string) => void;
  preview: string | null;
  isAnalyzing: boolean;
}

const ImageUpload = ({ onImageSelect, preview, isAnalyzing }: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageSelect(file, e.target?.result as string);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={`relative rounded-lg border-2 border-dashed transition-all duration-300 ${
        isDragging
          ? "border-primary bg-primary/5"
          : preview
          ? "border-border"
          : "border-muted-foreground/30 hover:border-primary/50"
      } ${isAnalyzing ? "pointer-events-none opacity-60" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      {preview ? (
        <div className="relative p-4">
          <img
            src={preview}
            alt="Uploaded poster"
            className="mx-auto max-h-[400px] rounded-md object-contain"
          />
          {!isAnalyzing && (
            <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm text-secondary-foreground transition-colors hover:bg-secondary/80">
              <Upload size={16} />
              Change image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
              />
            </label>
          )}
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center justify-center gap-4 p-12">
          <div className="rounded-full bg-secondary p-4">
            <ImageIcon size={32} className="text-muted-foreground" />
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground">
              Drop your poster here
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              or click to browse · PNG, JPG, WEBP
            </p>
          </div>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </label>
      )}
    </motion.div>
  );
};

export default ImageUpload;
