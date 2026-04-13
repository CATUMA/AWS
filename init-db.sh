#!/bin/bash
set -e

echo "Creando bases de datos para fcelectro..."

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" <<-EOSQL
    CREATE DATABASE productosdb;
    CREATE DATABASE inventariodb;
    GRANT ALL PRIVILEGES ON DATABASE productosdb TO $POSTGRES_USER;
    GRANT ALL PRIVILEGES ON DATABASE inventariodb TO $POSTGRES_USER;
EOSQL

echo "Bases de datos creadas exitosamente."
