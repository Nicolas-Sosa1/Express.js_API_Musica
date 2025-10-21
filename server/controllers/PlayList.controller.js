import { faker } from "@faker-js/faker";
import { v4 as uuidv4 } from "uuid";

const controladorPlaylist = {
    obtenerPlaylist: (req, res) => {
    const cantidad = faker.number.int({ min: 3, max: 10 });

    const canciones = Array.from({ length: cantidad }, () => ({
        id: uuidv4(),
        titulo: faker.music.songName(),
        artista: faker.person.fullName(),
        album: faker.commerce.productName(),
        duracion: `${faker.number.int({ min: 120, max: 420 })}s`,
        genero: faker.music.genre(),
        fechaLanzamiento: faker.date.past().toISOString().split("T")[0],
    }));

    const playlist = {
        idPlaylist: uuidv4(),
        nombre: faker.word.words(2),
        descripcion: faker.lorem.sentence(),
        canciones,
        creador: faker.internet.username(),
        fechaCreacion: faker.date.recent().toISOString().split("T")[0],
    };

    res.status(200).json(playlist);
    },
};

export default controladorPlaylist;
