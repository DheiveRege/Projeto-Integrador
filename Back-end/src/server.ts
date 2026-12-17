import express, { Application } from "express";
import { AppDataSource } from "./config/dataSource";

import userRoutes from "./routes/UserRoutes"
import carRoutes from "./routes/CarRoutes"
import incidentsRoutes from './routes/IncidentRoute'

import { errorHanler } from "./middlewares/errorHandler";


const PORT = 3000;
const app: Application = express();

app.use('/api', userRoutes)
app.use('/api', carRoutes)
app.use('api', incidentsRoutes)


app.use(errorHanler)

app.use(express.json())

AppDataSource.initialize()
    .then(() => {
        console.log('Banco de dados Crash Guardian');
        app.listen(PORT, () => {
            console.log(`Servidor rodando em: http://localhost:${PORT}`);
        })
    }).catch(() => {
        console.log('Banco de dados Crash Guardian nao inicializou, kkkk se fodeu');

    })