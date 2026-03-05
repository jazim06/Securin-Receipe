CREATE TABLE IF NOT EXISTS recipes (
    id SERIAL PRIMARY KEY,
    cuisine VARCHAR(255),
    title VARCHAR(500),
    rating FLOAT,
    prep_time INTEGER,
    cook_time INTEGER,
    total_time INTEGER,
    description TEXT,
    nutrients JSONB,
    serves VARCHAR(100)
);

CREATE INDEX idx_recipes_rating ON recipes (rating DESC NULLS LAST);
CREATE INDEX idx_recipes_cuisine ON recipes (cuisine);
CREATE INDEX idx_recipes_title ON recipes USING gin (title gin_trgm_ops);
CREATE INDEX idx_recipes_total_time ON recipes (total_time);
