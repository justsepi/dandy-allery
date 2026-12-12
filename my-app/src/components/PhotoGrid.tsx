import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import CustomizedDialogs from "./UI/FullscreenImage";
import { useEffect, useState } from "react";
import InputFileUpload from "./UI/FileUploadButton";
import { type GalleryItem, itemData } from "../utils/data";
import { Box, Container, IconButton } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";

export default function TitlebarImageList() {
  const [images, setImages] = useState<GalleryItem[]>(itemData);
  const [image, setImage] = useState<GalleryItem>();
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!image) return;
    const updated = images.find((item) => item.id === image.id);
    if (updated) setImage(updated);
  }, [images, image]);

  const uploadHandler = (files: FileList) => {
    const newItem: GalleryItem[] = Array.from(files).map((file) => ({
      id: crypto.randomUUID(),
      img: URL.createObjectURL(file),
      title: file.name,
      author: "@you",
      description: "Uploaded Image",
      order: 0,
    }));

    setImages((Prev) => [...Prev, ...newItem]);
  };

  return (
    <>
      <Container
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: "10px",
          pb: "50px",
        }}
      >
        <ImageList cols={3} gap={24} sx={{ width: "100%", height: "100%" }}>
          {images
            .sort((a, b) => a.order - b.order)
            .map((item) => (
              <ImageListItem key={item.id}>
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  onClick={() => {
                    setOpen(true);
                    setImage(item);
                  }}
                />
                <ImageListItemBar
                  sx={{}}
                  title={item.title}
                  subtitle={item.author}
                  actionIcon={
                    <IconButton
                      color="inherit"
                      onClick={() => {
                        setOpen(true);
                        setImage(item);
                      }}
                    >
                      <InfoIcon />
                    </IconButton>
                  }
                />
              </ImageListItem>
            ))}
        </ImageList>
        <Box>
          <InputFileUpload onUpload={uploadHandler} />
        </Box>
        <CustomizedDialogs
          open={open}
          setOpen={setOpen}
          imageData={image}
          setImages={setImages}
        />
      </Container>
    </>
  );
}
