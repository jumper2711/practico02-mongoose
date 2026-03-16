import mongoose from 'mongoose';

// Conexión a MongoDB
mongoose.connect('mongodb://clau:admi123@ac-0wuuwsd-shard-00-00.65fnqig.mongodb.net:27017,ac-0wuuwsd-shard-00-01.65fnqig.mongodb.net:27017,ac-0wuuwsd-shard-00-02.65fnqig.mongodb.net:27017/NodeMod3Cohorte5?ssl=true&replicaSet=atlas-fq63lt-shard-0&authSource=admin&retryWrites=true&w=majority')
  .then(() => console.log('✅ Conexión exitosa a MongoDB'))
  .catch(error => console.error('❌ Error al conectar a MongoDB:', error));

// Esquema y Modelo
const superheroSchema = new mongoose.Schema({
  nombreSuperHeroe: { type: String, required: true },
  nombreReal: { type: String, required: true },
  edad: { type: Number, min: 0 },
  planetaOrigen: { type: String, default: 'Desconocido' },
  debilidad: String,
  poderes: [String],
  aliados: [String],
  enemigos: [String],
  createdAt: { type: Date, default: Date.now },
  creador: String
}, { collection: 'Grupo-19' });

const SuperHero = mongoose.model('SuperHero', superheroSchema);

// Método 1: Insertar
async function insertSuperHero() {
  const hero = new SuperHero({
    nombreSuperHeroe: 'Spiderman',
    nombreReal: 'Peter Parker',
    edad: 25,
    planetaOrigen: 'Tierra',
    debilidad: 'Radioactiva',
    poderes: ['Trepar paredes', 'Sentido arácnido', 'Super fuerza', 'Agilidad'],
    aliados: ['Ironman'],
    enemigos: ['Duende Verde'],
    creador: 'claudio'
  });
  await hero.save();
  console.log('✅ Superhéroe insertado:', hero);
}

// Método 2: Actualizar
async function updateSuperHero(nombreSuperHeroe) {
  const result = await SuperHero.updateOne(
    { nombreSuperHeroe: nombreSuperHeroe },
    { $set: { edad: 26 } }
  );
  console.log('✅ Resultado de la actualización:', result);
}

// Método 3: Eliminar
async function deleteSuperHero(nombreSuperHeroe) {
  const result = await SuperHero.deleteOne({ nombreSuperHeroe: nombreSuperHeroe });
  console.log('✅ Superhéroe eliminado:', result);
}

// Método 4: Buscar
async function findSuperHeroes() {
  const heroes = await SuperHero.find({ planetaOrigen: 'Tierra' });
  console.log('✅ Superhéroes encontrados:', heroes);
}

// Ejecutar métodos
async function main() {
  await insertSuperHero();
  await updateSuperHero('Spiderman');
  await findSuperHeroes();
  await deleteSuperHero('Spiderman');
  mongoose.connection.close();
}

main();