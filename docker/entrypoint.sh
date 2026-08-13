#!/bin/bash

# Start SQL Server op de achtergrond
/opt/mssql/bin/sqlservr &
SQLPID=$!

# Wacht tot SQL Server klaar is
echo "Wachten op SQL Server..."
sleep 20

# Voer het init script uit
/opt/mssql-tools18/bin/sqlcmd \
  -S localhost \
  -U sa \
  -P "$SA_PASSWORD" \
  -i /init-db.sql \
  -No \
  -C

echo "✅ Database aangemaakt!"

# Houd SQL Server op de voorgrond
wait $SQLPID