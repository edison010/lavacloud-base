import { crearApp } from "./app.js";

const puerto = Number(process.env.PORT ?? 4000);
crearApp().listen(puerto, () => console.log(`API de LavaCloud en http://localhost:${puerto}`));
