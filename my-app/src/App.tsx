import { AppBar, Box, Container } from "@mui/material";
import StandardImageList from "./components/PhotoGrid";

export default function App() {
  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          bgcolor: "rgba(236, 235, 232, 0.82)",
          backdropFilter: "blur",
          borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
          color: "text.primary",
        }}
      >
        <Container maxWidth="lg"></Container>
      </AppBar>
      <header className="app-header">
        <h1>Gallery</h1>
      </header>
      <Box>
        <StandardImageList />
      </Box>
    </>
  );
}
