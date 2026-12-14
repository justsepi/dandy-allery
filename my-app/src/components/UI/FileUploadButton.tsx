import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const VisuallyHiddenInput = styled("input")({
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

interface InputFileUploadProps {
  onUpload: (files: FileList) => void;
}

export default function InputFileUpload({ onUpload }: InputFileUploadProps) {
  return (
    <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
      sx={{
        position: "fixed",
        bottom: "24px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1300,
        boxShadow: "0 8px 24px rgba(0, 0, 0,0.18)",
      }}
    >
      Upload files
      <VisuallyHiddenInput
        type="file"
        accept="image/*"
        onChange={(event) => {
          if (event.target.files) {
            onUpload(event.target.files);
            event.target.value = "";
          }
        }}
        multiple
      />
    </Button>
  );
}
