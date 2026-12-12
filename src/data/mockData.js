/**
 * Datos de ejemplo del prototipo.
 *
 * Vive aparte de los componentes para que, cuando exista el backend, se
 * sustituya este módulo por las llamadas reales sin tocar la capa de vista.
 */

export const currentUser = {
  name: 'Nombre usuario',
  institution: 'Universidad Iberoamericana',
}

export const transportTypes = [
  { id: 'bus', label: 'Buses' },
  { id: 'bike', label: 'Bicicletas' },
  { id: 'scooter', label: 'Scooters' },
]

export const destinations = [
  {
    id: 'bus-biblioteca',
    name: 'Biblioteca',
    minutes: 10,
    address: 'Calle 14 #12-23',
    transport: 'bus',
  },
  {
    id: 'bike-biblioteca',
    name: 'Biblioteca',
    minutes: 15,
    address: 'Calle 14 #12-23',
    transport: 'bike',
  },
  {
    id: 'scooter-biblioteca',
    name: 'Biblioteca',
    minutes: 20,
    address: 'Calle 14 #12-23',
    transport: 'scooter',
  },
]

/** Horarios por tipo de transporte: salida, llegada y duración. */
export const routesByTransport = {
  bus: [
    { id: 'Ruta 1', departure: '09:00', arrival: '12:00', duration: '9 min' },
    { id: 'Ruta 2', departure: '09:30', arrival: '14:00', duration: '9 min' },
    { id: 'Ruta 3', departure: '10:00', arrival: '13:00', duration: '9 min' },
    { id: 'Ruta 4', departure: '09:00', arrival: '12:00', duration: '9 min' },
    { id: 'Ruta 5', departure: '09:30', arrival: '14:00', duration: '9 min' },
    { id: 'Ruta 6', departure: '10:00', arrival: '13:00', duration: '9 min' },
    { id: 'Ruta 7', departure: '09:00', arrival: '12:00', duration: '9 min' },
    { id: 'Ruta 8', departure: '09:30', arrival: '14:00', duration: '9 min' },
    { id: 'Ruta 9', departure: '10:00', arrival: '13:00', duration: '9 min' },
  ],
  bike: [
    { id: 'Ciclo 1', departure: '06:30', arrival: '07:00', duration: '15 min' },
    { id: 'Ciclo 2', departure: '08:00', arrival: '08:30', duration: '15 min' },
    { id: 'Ciclo 3', departure: '12:00', arrival: '12:30', duration: '18 min' },
    { id: 'Ciclo 4', departure: '16:00', arrival: '16:30', duration: '15 min' },
  ],
  scooter: [
    { id: 'Scooter 1', departure: '07:00', arrival: '07:20', duration: '20 min' },
    { id: 'Scooter 2', departure: '11:00', arrival: '11:20', duration: '20 min' },
    { id: 'Scooter 3', departure: '15:00', arrival: '15:25', duration: '22 min' },
  ],
}

/**
 * Ruta activa mostrada en la vista «Ruta actual».
 *
 * `coords` son pares [latitud, longitud] sobre Teusaquillo, Bogotá: alimentan
 * los marcadores y la polilínea del mapa.
 */
export const activeRoute = {
  destination: 'Biblioteca principal',
  eta: 'Llegada en 5 min',
  stops: [
    {
      id: 'biblioteca-central',
      name: 'Biblioteca central',
      eta: 'Llegada en 5 min',
      coords: [4.6486, -74.062],
    },
    {
      id: 'estadio-deportivo',
      name: 'Estadio deportivo',
      eta: 'Llegada en 14 min',
      coords: [4.643, -74.0705],
    },
  ],
}

/** Viajes por día de la semana: alimenta el gráfico de barras de Reportes. */
export const weeklyTrips = [
  { day: 'Lun', trips: 3 },
  { day: 'Mar', trips: 5 },
  { day: 'Mié', trips: 4 },
  { day: 'Jue', trips: 7 },
  { day: 'Vie', trips: 4 },
  { day: 'Sáb', trips: 2 },
]

export const recentTrips = [
  { id: 1, day: 'Lunes', route: 'Ruta 1', departure: '09:00', arrival: '12:00', duration: '10 min' },
  { id: 2, day: 'Lunes', route: 'Ruta 2', departure: '14:00', arrival: '10:00', duration: '10 min' },
  { id: 3, day: 'Martes', route: 'Ruta 3', departure: '09:00', arrival: '12:00', duration: '9 min' },
  { id: 4, day: 'Martes', route: 'Ruta 4', departure: '09:00', arrival: '12:00', duration: '9 min' },
  { id: 5, day: 'Miércoles', route: 'Ruta 5', departure: '09:00', arrival: '12:00', duration: '9 min' },
  { id: 6, day: 'Jueves', route: 'Ruta 6', departure: '09:00', arrival: '12:00', duration: '9 min' },
  { id: 7, day: 'Viernes', route: 'Ruta 7', departure: '09:00', arrival: '12:00', duration: '9 min' },
]
