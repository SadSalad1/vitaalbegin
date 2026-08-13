IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'vitaalbegin_db')
BEGIN
    CREATE DATABASE vitaalbegin_db;
END