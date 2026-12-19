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
import { Controller, FormProvider, useForm } from "react-hook-form";
import { TextField } from "@mui/material";
import { Box } from "@mui/material";

interface ModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  imageData?: GalleryItem;
  setImages: Dispatch<SetStateAction<GalleryItem[]>>;
  onUpdate: (id: string, updates: Partial<GalleryItem>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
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
    defaultValues: {},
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
        slotProps={{
          paper: {
            sx: { bgcolor: "transparent", boxShadow: "none", gap: 1.5 },
          },
        }}
      >
        <Box
          sx={{
            bgcolor: "#fdfdfb",
            pt: 1.25,
            px: 2,
            pb: 3.5,
            borderRadius: 1.5,
            boxShadow: "0 24px 60px rgba(0, 0, , 0.35)",
            position: "relative",
          }}
        >
          <DialogTitle
            sx={{
              m: 2,
              p: 0,
              color: "text.primary",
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
          <Box
            sx={{
              width: "100%",
              bgcolor: "#ecebe8",
              borderRadius: 1,
              overFlow: "hidden",
            }}
          >
            <img
              src={imageData?.img}
              alt={imageData?.title}
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </Box>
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

          <FormProvider
            onSubmit={handleSubmit(onSubmit)}
            style={{ display: "block" }}
          >
            {isEditing && (
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <TextField
                    sx={{
                      my: "20px",
                      display: "flex",
                      flexDirection: "column",
                      alignments: "center",
                    }}
                    multiline
                    {...field}
                    label="Description"
                  />
                )}
              />
            )}
            <DialogContent
              sx={{
                px: 0,
                pt: 2,
                pb: 0,
              }}
            >
              {isEditing ? (
                <>
                  <Controller
                    name="order"
                    control={control}
                    rules={{
                      required: "Order is required",
                      min: {
                        value: 0,
                        message: "Must be between 1 and 100",
                      },
                      validate: (value) =>
                        Number.isInteger(Number(value)) ||
                        "Only whole numbers are allowed",
                    }}
                    render={({ field }) => (
                      <TextField type="number" {...field} label="Order" />
                    )}
                  />
                </>
              ) : (
                <Typography
                  sx={{
                    textAlign: "center",
                    maxHeight: 110,
                    overflowY: "auto",
                    overflowWrap: "anywhere",
                    px: 2,
                  }}
                  gutterBottom
                >
                  {imageData?.description}
                </Typography>
              )}
            </DialogContent>
          </FormProvider>
        </Box>
        <DialogActions
          sx={{
            bgcolor: "#ffffff",
            borderRadius: 999,
            px: 2,
            alignSelf: "center",
          }}
        >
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
    </>
  );
}
