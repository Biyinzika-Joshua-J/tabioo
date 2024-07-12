export const relationalDatabaseFieldTypes = [
  // Numeric Data Types
  {
    type: 'TINYINT',
    description: 'A very small integer',
    range: '-128 to 127',
    bytes: 1,
    data: 'numeric'
  },
  {
    type: 'SMALLINT',
    description: 'A small integer',
    range: '-32768 to 32767',
    bytes: 2,
    data: 'numeric'
  },
  {
    type: 'MEDIUMINT',
    description: 'A medium-sized integer',
    range: '-8388608 to 8388607',
    bytes: 3,
    data: 'numeric'
  },
  {
    type: 'INT',
    description: 'A standard integer',
    range: '-2147483648 to 2147483647',
    bytes: 4,
    data: 'numeric'
  },
  {
    type: 'BIGINT',
    description: 'A large integer',
    range: '-9223372036854775808 to 9223372036854775807',
    bytes: 8,
    data: 'numeric'
  },
  {
    type: 'FLOAT',
    description: 'A floating-point number',
    precision: 'Single precision',
    bytes: 4,
    data: 'numeric'
  },
  {
    type: 'DOUBLE',
    description: 'A double precision floating-point number',
    precision: 'Double precision',
    bytes: 8,
    data: 'numeric'
  },
  {
    type: 'DECIMAL',
    description: 'A fixed-point number',
    usage: 'Used for precise values like monetary data',
    precision: 'Defined by user',
    bytes: 'Varies',
    data: 'numeric'
  },

  // Date and Time Data Types
  {
    type: 'DATE',
    description: 'A date value',
    format: 'YYYY-MM-DD',
    bytes: 3,
    data: 'date'
  },
  {
    type: 'DATETIME',
    description: 'A date and time value',
    format: 'YYYY-MM-DD HH:MM:SS',
    bytes: 8,
    data: 'numeric'
  },
  {
    type: 'TIMESTAMP',
    description: 'A timestamp value',
    format: 'YYYY-MM-DD HH:MM:SS',
    bytes: 4,
    data: 'numeric'
  },
  {
    type: 'TIME',
    description: 'A time value',
    format: 'HH:MM:SS',
    bytes: 3,
    data: 'numeric'
  },
  {
    type: 'YEAR',
    description: 'A year value',
    range: '1901 to 2155',
    bytes: 1,
    data: 'numeric'
  },

  // String Data Types
  {
    type: 'CHAR',
    description: 'A fixed-length string',
    maxLength: '255 characters',
    usage: 'When all values are roughly the same length',
    data: 'string'
  },
  {
    type: 'VARCHAR',
    description: 'A variable-length string',
    maxLength: '65535 characters',
    usage: 'When values vary greatly in length',
    data: 'string'
  },
  {
    type: 'TEXT',
    description: 'A text field with a maximum length',
    maxLength: '65535 characters',
    usage: 'For large text data',
    data: 'string'
  },
  {
    type: 'BLOB',
    description: 'A binary large object',
    usage: 'For storing binary data like images and files',
    data: 'string'
  },

  // Boolean Data Type
  {
    type: 'BOOLEAN',
    description: 'A boolean value',
    values: 'TRUE or FALSE',
    usage: 'For logical data',
    data: 'boolean'
  },

  // Spatial Data Types
  {
    type: 'GEOMETRY',
    description: 'A geometric object',
    usage: 'For spatial data',
    specifics: 'Varies by database',
    data: 'geometry'
  },

  // JSON Data Type
  {
    type: 'JSON',
    description: 'A JSON object',
    usage: 'For storing JSON formatted data',
    specifics: 'Varies by database',
    data: 'json'
  },

  // Other Data Types
  {
    type: 'ENUM',
    description: 'A list of predefined values',
    usage: 'For selecting one value from a list',
    data: 'others'
  },
  {
    type: 'SET',
    description: 'A set of predefined values',
    usage: 'For selecting multiple values from a list',
    data: 'others'
  },
  {
    type: 'UUID',
    description: 'A universally unique identifier',
    usage: 'For unique identifiers',
    specifics: 'Varies by database',
    data: 'others'
  }
];
