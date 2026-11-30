import { useState, type Dispatch, type SetStateAction } from "react";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import { type GalleryItem } from "../../utils/data";
import { Controller, useForm } from "react-hook-form";
import { TextField } from "@mui/material";

interface ModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  imageData?: GalleryItem;
  setImages: Dispatch<SetStateAction<GalleryItem[]>>;
}

interface IEditFormInputs {
  order: number;
  author: string;
  title: string;
  description: string;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

export default function CustomizedDialogs({
  open,
  setOpen,
  imageData,
  setImages,
}: ModalProps) {
  const handleClose = () => {
    setOpen(false);
  };
  const { control, getFieldState, handleSubmit } = useForm<IEditFormInputs>({
    defaultValues: {
      author: "sina",
    },
  });
  console.log(getFieldState("author"));

  const [openDeleteModal, setDeleteModal] = useState(false);
  const [openEditModal, setEditModal] = useState(false);

  const deleteHandler = () => {
    if (!imageData) return;
    setImages((prev) => prev.filter((item) => item.id !== imageData.id));
    setDeleteModal(false);
    handleClose();
  };

  const onSubmit = (p: IEditFormInputs) => {
    console.log(p);
  };

  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogTitle
          sx={{ m: 8, p: 1, color: "inherit" }}
          id="customized-dialog-title"
        >
          {imageData?.title}
        </DialogTitle>
        <img
          src={imageData?.img}
          alt={imageData?.title}
          style={{
            display: "block",
            maxWidth: "100vw",
            maxHeight: "35vh",
          }}
        />
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: "absolute",
            right: 5,
            top: 5,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <Typography gutterBottom>{imageData?.description}</Typography>
        </DialogContent>
        <DialogActions>
          <Button
            sx={{ color: "red" }}
            autoFocus
            onClick={() => setDeleteModal(true)}
          >
            Delete
          </Button>
          <Button onClick={() => setEditModal(true)}>Edit</Button>
        </DialogActions>
      </BootstrapDialog>
      <Dialog open={openDeleteModal} onClose={() => setDeleteModal(false)}>
        <DialogTitle sx={{ color: "inherit" }}>Delete this image?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setDeleteModal(false)}>Cancel</Button>
          <Button sx={{ color: "red" }} onClick={deleteHandler}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openEditModal} onClose={() => setEditModal(false)}>
        <DialogTitle sx={{ color: "inherit" }}>Editing</DialogTitle>
        <DialogActions>
          <Controller
            name={"author"}
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField onChange={onChange} value={value} label={"author"} />
            )}
          />
          <Controller
            name={"description"}
            control={control}
            render={({ field: { onChange, value } }) => (
              <TextField
                onChange={onChange}
                value={value}
                label={"description"}
              />
            )}
          />
          <Button onClick={() => setEditModal(false)}>Cancel</Button>
          <Button onClick={handleSubmit(onSubmit)} sx={{ color: "green" }}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
