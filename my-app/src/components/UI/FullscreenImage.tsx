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
  const { control, handleSubmit } = useForm<IEditFormInputs>({
    values: imageData,
    defaultValues: {
      author: "",
    },
  });
  const [openDeleteModal, setDeleteModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleClose = () => {
    setIsEditing(false);
    setOpen(false);
  };

  const deleteHandler = () => {
    if (!imageData) return;
    setImages((prev) => prev.filter((item) => item.id !== imageData.id));
    setDeleteModal(false);
    handleClose();
  };

  const onSubmit = (p: IEditFormInputs) => {
    if (!imageData) return;
    setImages((Prev) =>
      Prev.map((item) => (item.id === imageData.id ? { ...item, ...p } : item)),
    );
    setIsEditing(false);
    console.log(p);
  };
  console.log(isEditing);
  return (
    <>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogTitle
          sx={{
            m: 8,
            p: 1,
            color: "inherit",
            textAlign: "center",
          }}
          id="customized-dialog-title"
        >
          {isEditing ? (
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Title" size="small" />
              )}
            />
          ) : (
            imageData?.title
          )}
        </DialogTitle>
        <img
          src={imageData?.img}
          alt={imageData?.title}
          style={{
            display: "block",
            maxWidth: "90vw",
            maxHeight: "35vh",
          }}
        />
        <IconButton
          type="button"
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

        <form style={{ display: "block" }}>
          <DialogContent
            sx={{
              display: "flex",
              alignment: "center",
              gap: 2,
            }}
            dividers
          >
            {isEditing ? (
              <>
                <Controller
                  name="author"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} label="Author" />
                  )}
                />
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <TextField multiline {...field} label="Description" />
                  )}
                />
                <Controller
                  name="order"
                  control={control}
                  render={({ field }) => <TextField {...field} label="Order" />}
                />
              </>
            ) : (
              <Typography
                sx={{ textAlign: "center", alignment: "center" }}
                gutterBottom
              >
                {imageData?.description}
              </Typography>
            )}
          </DialogContent>
          <DialogActions>
            <Button
              type="button"
              sx={{ color: "red" }}
              autoFocus
              onClick={() =>
                isEditing ? setIsEditing(false) : setDeleteModal(true)
              }
            >
              {isEditing ? "cancel" : "Delete"}
            </Button>
            {isEditing ? (
              <Button type="button" onClick={handleSubmit(onSubmit)}>
                save
              </Button>
            ) : (
              <Button type="button" onClick={() => setIsEditing(true)}>
                edit
              </Button>
            )}
          </DialogActions>
        </form>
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
      {/* <Dialog open={isEditing} onClose={() => setIsEditing(false)}>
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
          <Button onClick={() => setIsE(false)}>Cancel</Button>
          <Button onClick={handleSubmit(onSubmit)} sx={{ color: "green" }}>
            Submit
          </Button>
        </DialogActions>
      </Dialog> */}
    </>
  );
}
