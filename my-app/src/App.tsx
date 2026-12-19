import { Box } from "@mui/material";
import StandardImageList from "./components/PhotoGrid";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#ffffff" }}>
      <StandardImageList />
    </Box>
  );
}
