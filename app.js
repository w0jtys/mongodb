const { MongoClient, ObjectId } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function main() {
  await client.connect();

  const db = client.db('zadania_db');
  const zadania = db.collection('zadania');

  const dodane = await zadania.insertOne({
    tytul: 'Zrobić prezentację',
    opis: 'Przygotować slajdy o MongoDB',
    status: 'do zrobienia'
  });
  console.log('Dodano:', dodane.insertedId);

  const wszystkieZadania = await zadania.find({}).toArray();
  console.log('Wszystkie zadania:', wszystkieZadania);

  await zadania.updateOne(
    { _id: dodane.insertedId },
    { $set: { status: 'w toku' } }
  );
  console.log('Zaktualizowano status zadania');

  await zadania.deleteOne({ _id: dodane.insertedId });
  console.log('Usunięto zadanie');

  await client.close();
}

main();