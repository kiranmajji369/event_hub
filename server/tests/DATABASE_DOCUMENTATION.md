# Database Documentation

Database: `event_hub_db` on local XAMPP MariaDB/MySQL.

Apply safely from the project root:

```powershell
npm run db:check
npm run db:migrate
npm run db:seed
```

Base schema is in `server/database/schema.sql`. Versioned migrations are in `server/database/migrations`. Migrations use `schema_migrations` and do not drop or truncate records. Test database setup refuses to run unless `TEST_DB_NAME=event_hub_test_db` is explicitly supplied.
