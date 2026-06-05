const { MongoClient } = require('mongodb');

var stats =[
    {
        'city': 'San Juan', 
        'zip': '00926', 
        'state': 'PR', 
        'income': '34781',
        'age': '44'
    },
    {
        'city': 'Corona', 
        'zip': '11368', 
        'state': 'NY', 
        'income': '50797',
        'age': '32'
    },
    {
        'city': 'Chicago', 
        'zip': '60629', 
        'state': 'IL', 
        'income': '42019',
        'age': '31'
    },
    {
        'city': 'El Paso', 
        'zip': '79936', 
        'state': 'TX', 
        'income': '54692',
        'age': '31'
    },
    {
        'city': 'Los Angeles', 
        'zip': '90011', 
        'state': 'CA', 
        'income': '36954',
        'age': '28'
    },
    {
        'city': 'Norwalk', 
        'zip': '90650', 
        'state': 'CA', 
        'income': '66453',
        'age': '35'
    }
];

async function run() {
  const url = 'mongodb://127.0.0.1:27017/statsdb';
  const client = new MongoClient(url);

  try {
    // 1. Create a database called statsdb
    await client.connect();
    console.log('Database statsdb created!');
    
    const db = client.db('statsdb');

    // 2. Create a collection called uscensus
    const collection = await db.createCollection('uscensus');
    console.log('Collection uscensus created!');

    // 3. Add the given data to the collection
    await collection.insertMany(stats);
    console.log('Initial data inserted!');

    // 4. Add the following records
    const extraRecords = [
      {
        'city': 'Pacoima',
        'zip': '91331',
        'state': 'CA',
        'income': '60360',
        'age': '33'
      },
      {
        'city': 'Ketchikan',
        'zip': '99950',
        'state': 'AK',
        'income': '00000',
        'age': '00'
      }
    ];
    await collection.insertMany(extraRecords);
    console.log('Additional records inserted!');

    // 5. Find out the zip code for Corona, NY
    const coronaRecord = await collection.findOne({ city: 'Corona', state: 'NY' });
    console.log(`Zip code for Corona, NY: ${coronaRecord.zip}`);

    // 6. Find out the income for all cities in California
    const caRecords = await collection.find({ state: 'CA' }).toArray();
    console.log('Income for all cities in California:');
    caRecords.forEach(rec => {
      console.log(`City: ${rec.city}, Income: ${rec.income}`);
    });

    // 7. Update the income and age for Alaska: 38910 and 46 respectively
    const updateRes = await collection.updateOne(
      { state: 'AK' },
      { $set: { income: '38910', age: '46' } }
    );
    console.log(`Updated Alaska record. Modified count: ${updateRes.modifiedCount}`);

    // 8. Sort records in ascending order by state
    const sortedRecords = await collection.find().sort({ state: 1 }).toArray();
    console.log('Sorted list of all records by state (ascending):');
    console.log(sortedRecords);

  } catch (error) {
    console.error('Error occurred in homework run:', error);
  } finally {
    await client.close();
  }
}

run();