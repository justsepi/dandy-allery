import { Box } from "@mui/material";
import StandardImageList from "./components/PhotoGrid";

export default function App() {
  return (
    <>
      <header className="app-header">
        <h1>Gallery</h1>
      </header>
      <Box>
        <StandardImageList />
      </Box>
    </>
  );
}
