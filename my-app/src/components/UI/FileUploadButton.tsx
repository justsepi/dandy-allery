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
        bgcolor: "#f5f5f7",
        color: "#111111",
        borderRadius: "999",
        px: 2.25,
        py: 0.75,
        fontsize: "0.875rem",
        fontWeight: "600",
        letterSpacing: "-0.01em",
        textTransform: "none",
        boxShadow: "none",
        "&:hover": {
          bgcolor: "#e8e8ed",
          boxShadow: "none",
        },
      }}
    >
      Upload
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
