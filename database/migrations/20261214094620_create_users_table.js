
/**
 * Migration: Create users table
 */

export async function up(knex) {

    await knex.schema.createTable('users', (table) => {

        table.increments('id').unsigned().primary();

        table.string('username', 50).notNullable().unique();
        table.string('email', 150).notNullable().unique();

        table.string('password_hash', 255).notNullable();

        table.string('name', 150).notNullable();

        table.enu('role', [
            'admin',
            'manager',
            'user'
        ]).notNullable().defaultTo('user');

        table.boolean('is_active').notNullable().defaultTo(true);

        table.timestamp('created_at')
            .notNullable()
            .defaultTo(knex.fn.now());

        table.timestamp('updated_at')
            .notNullable()
            .defaultTo(
                knex.raw(
                    'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
                )
            );

        table.index(
            ['is_active'],
            'idx_users_active'
        );

    });

}

/**
 * Rollback: Remove users table
 */

export async function down(knex) {

    await knex.schema.dropTableIfExists('users');

}