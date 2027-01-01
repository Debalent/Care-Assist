CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  account TEXT NOT NULL UNIQUE,
  neighborhood TEXT NOT NULL,
  last_interaction DATE NOT NULL
);

CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  use TEXT NOT NULL,
  edited DATE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Ready', 'Draft')),
  body TEXT NOT NULL
);

CREATE TABLE reference_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL,
  source TEXT NOT NULL,
  review TEXT NOT NULL
);
