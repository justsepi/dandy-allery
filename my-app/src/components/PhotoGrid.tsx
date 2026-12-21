import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import CustomizedDialogs from "./UI/FullscreenImage";
import { useEffect, useState } from "react";
import InputFileUpload from "./UI/FileUploadButton";
import { type GalleryItem } from "../utils/data";
import { Box, Container, Typography } from "@mui/material";
import {
  getPhotos,
  updatePhoto,
  deletePhoto,
  createPhoto,
} from "../api/photoApi";

export default function TitlebarImageList() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState<boolean>(false);

  const selectedImage = images.find((item) => item.id === selectedId);

  // useEffect(() => {
  //   if (!image) return;
  //   const updated = images.find((item) => item.id === image.id);
  //   if (updated) setImage(updated);
  // }, [images, image]);

  useEffect(() => {
    getPhotos().then((photos) => setImages(photos));
  }, []);
  // useEffect(() => {
  //   async function getPhotos() {
  //     const response = await fetch("http://localhost:4000/photos");

  //     const photos = await response.json();

  //     return photos;
  //   }
  //   getPhotos().then((e) => setImages(e));
  // }, []);

  const uploadHandler = async (files: FileList) => {
    for (const file of Array.from(files)) {
      const newItem: Omit<GalleryItem, "id"> = {
        img: URL.createObjectURL(file),
        title: file.name,
        author: "@you",
        description: "Uploaded Image",
        order: images.length,
      };

      const savedItem = await createPhoto(newItem);
      setImages((prev) => [...prev, savedItem]);
    }
  };

  const updateHandler = async (id: string, updates: Partial<GalleryItem>) => {
    const updatedItem = await updatePhoto(id, updates);
    setImages((prev) =>
      prev.map((item) => (item.id === id ? updatedItem : item)),
    );
  };

  const deleteHandler = async (id: string) => {
    const target = images.find((item) => item.id === id);

    await deletePhoto(id);
    if (target?.img.startsWith("blobs:")) {
      URL.revokeObjectURL(target.img);
    }

    setImages((prev) => prev.filter((item) => item.id !== id));
    setOpen(false);
    setSelectedId(null);
  };
  // const uploadHandler = (files: FileList) => {
  //   const newItem: GalleryItem[] = Array.from(files).map((file) => ({
  //     id: crypto.randomUUID(),
  //     img: URL.createObjectURL(file),
  //     title: file.name,
  //     author: "@you",
  //     description: "Uploaded Image",
  //     order: 0,
  //   }));

  //   setImages((Prev) => [...Prev, ...newItem]);
  // };

  return (
    <Container
      maxWidth="lg"
      sx={{
        pt: { xs: 4, sm: 7 },
        pb: 10,
        px: { xs: 2.5, sm: 4 },
      }}
    >
      <Box
        sx={{
          mb: 4,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontSize: "2rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "#111111",
          }}
        >
          Photos
        </Typography>
      </Box>
      <ImageList cols={3} gap={18} sx={{ width: "100%", height: "100%" }}>
        {images
          .sort((a, b) => a.order - b.order)
          .map((item) => (
            <ImageListItem
              key={item.id}
              onClick={() => {
                setOpen(true);
                setSelectedId(item.id);
              }}
              sx={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                bgcolor: "#f5f5f7",
                boxShadow: "0 2px 10px rgba(0, 0, )",
              }}
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
                onClick={() => {
                  setOpen(true);
                  setSelectedId(item.id);
                }}
              />
            </ImageListItem>
          ))}
      </ImageList>
      <Box
        sx={{
          position: "fixed",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1200,
        }}
      >
        <InputFileUpload onUpload={uploadHandler} />
      </Box>

      <CustomizedDialogs
        open={open}
        setOpen={setOpen}
        imageData={selectedImage}
        setImages={setImages}
        onUpdate={updateHandler}
        onDelete={deleteHandler}
      />
    </Container>
  );
}
