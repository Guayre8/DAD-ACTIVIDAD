import Ficha from "./components/Ficha";
import { Box } from "@mui/material";

export default function App() {
  const animals = [
    {
      id: 0,
      animal: "gato",
      atribute: "feliz",
      imageUrl: "public/img/cat.jpg",
      imageSize: 150,
      description: "Gato común",
    },
    {
      id: 1,
      animal: "perro",
      atribute: "bello",
      imageUrl: "public/img/dog.jpg",
      imageSize: 150,
      description: "Perro callejero",
    },
    {
      id: 2,
      animal: "loro",
      atribute: "hablador",
      imageUrl: "public/img/bird.jpg",
      imageSize: 150,
      description: "Loro de la jungla",
    },
    {
      id: 3,
      animal: "tortuga",
      atribute: "perezosa",
      imageUrl: "public/img/turtle.jpg",
      imageSize: 150,
      description: "Tortuga tranquila",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        mt: 4,
      }}
    >
      {animals.map((animal) => (
        <Ficha
          key={animal.id}
          animal={animal.animal}
          atribute={animal.atribute}
          imageUrl={animal.imageUrl}
          imageSize={animal.imageSize}
          description={animal.description}
        />
      ))}
    </Box>
  );
}
