import { Box } from "@mui/material";
import "./App.css";
import StandardImageList from "./components/PhotoGrid";

export default function App() {
  return (
    <>
      <header className=".header">
        <h1>Gallery</h1>
      </header>
      <Box>
        <StandardImageList />
      </Box>
    </>
  );
}
