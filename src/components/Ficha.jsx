import { Box, Typography, Avatar, Paper } from "@mui/material";

export default function Ficha({ animal, atribute, imageUrl, imageSize, description }) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        m: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 250,
        textAlign: "center",
      }}
    >
      <Typography variant="h6" sx={{ color: "#f5a623" }}>
        {animal.toUpperCase()}
      </Typography>

      <Avatar
        alt={animal}
        src={imageUrl}
        sx={{ width: imageSize, height: imageSize, my: 2 }}
      />

      <Typography variant="subtitle1">{atribute}</Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </Paper>
  );
}
