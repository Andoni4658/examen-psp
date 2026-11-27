const express = require('express');
const fs = require('fs');
const pc = require('picocolors');
const app = express();
const port = 4567;

const incidencias = require('./DATOS_API/incidencias.json');
const clientes = require('./DATOS_API/clientes.json');
