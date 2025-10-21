import { faker } from "@faker-js/faker";
import { v4 as uuidv4 } from "uuid";

const controladorCancion = {
    obtenerCancion: (req, res) => {
        const cancion = {
        id: uuidv4(),
        titulo: faker.music.songName(),
        artista: faker.person.fullName(),
        album: faker.commerce.productName(),
        duracion: `${faker.number.int({ min: 120, max: 420 })}s`,
        genero: faker.music.genre(),
        fechaLanzamiento: faker.date.past().toISOString().split("T")[0],
    };

    res.status(200).json(cancion);
    },
};

export default controladorCancion;
