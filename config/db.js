const knex = require('knex');
const db = knex({
  client: 'sqlite3',
  connection: { filename: '/tmp/vehicle.db' },
  useNullAsDefault: true,
});

const initDb = async () => {
  if (!(await db.schema.hasTable('users'))) {
    await db.schema.createTable('users', (table) => {
  table.increments('id').primary();
  table.string('username').notNullable();   // ✅ ADD THIS
  table.string('email').unique().notNullable();
  table.string('password').notNullable();
});

  }
 if (!(await db.schema.hasTable('services'))) {
  await db.schema.createTable('services', (table) => {
  table.increments('id').primary();
  table.integer('user_id').notNullable();   // ✅ snake_case
  table.string('vehicle_number').notNullable();
  table.string('service_type').notNullable();
  table.string('date').notNullable();
  table.string('status').defaultTo('Pending'); // ✅ required
});

}
};

// Exporting as an object is safer for multi-part apps
module.exports = { db, initDb };