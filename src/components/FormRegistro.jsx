import { useState } from "react";
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
} from "@mui/material";

export default function FormRegistro() {
  const [data, setData] = useState({
    nombre: "",
    raza: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Mascota registrada:\nNombre: ${data.nombre}\nRaza: ${data.raza}`);
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={2} sx={{ p: 3, mt: 2 }}>
        <Typography
          variant="subtitle1"
          align="center"
          sx={{ color: "#f5a623", mb: 2 }}
        >
          Registra tu mascota
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            alignItems: "center",
          }}
        >
          <TextField
            label="Nombre Mascota"
            name="nombre"
            value={data.nombre}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Raza"
            name="raza"
            value={data.raza}
            onChange={handleChange}
            fullWidth
          />
        </Box>

        <Box sx={{ textAlign: "center", mt: 2 }}>
          <Button
            type="submit"
            variant="text"
            sx={{
              color: "#f5a623",
              fontWeight: "bold",
              borderTop: "1px solid #ddd",
              borderRadius: 0,
              width: "100%",
              mt: 2,
            }}
          >
            REGISTRAR
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
