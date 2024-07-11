export const relationalDatabaseFieldTypes = [
  // Numeric Data Types
  'TINYINT',
  'SMALLINT',
  'MEDIUMINT',
  'INT',
  'INTEGER',
  'BIGINT',
  'FLOAT',
  'DOUBLE',
  'DECIMAL',
  'NUMERIC',

  // Date and Time Data Types
  'DATE',
  'DATETIME',
  'TIMESTAMP',
  'TIME',
  'YEAR',

  // String Data Types
  'CHAR',
  'VARCHAR',
  'TINYTEXT',
  'TEXT',
  'MEDIUMTEXT',
  'LONGTEXT',
  'BINARY',
  'VARBINARY',
  'TINYBLOB',
  'BLOB',
  'MEDIUMBLOB',
  'LONGBLOB',

  // Boolean Data Type
  'BOOLEAN',

  // Spatial Data Types (for databases that support GIS)
  'GEOMETRY',
  'POINT',
  'LINESTRING',
  'POLYGON',
  'MULTIPOINT',
  'MULTILINESTRING',
  'MULTIPOLYGON',
  'GEOMETRYCOLLECTION',

  // JSON Data Type (for databases that support JSON)
  'JSON',

  // Other Data Types
  'ENUM',
  'SET',
  'XML', // Supported by some databases
  'UUID', // Supported by some databases
  'CIDR', // Supported by some databases like PostgreSQL
  'INET', // Supported by some databases like PostgreSQL
  'MACADDR' // Supported by some databases like PostgreSQL
];
