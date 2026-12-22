-- قاعدة بيانات PostgreSQL لمنصة وِين المكان؟ | Where Is It?
CREATE TABLE IF NOT EXISTS players (
  id UUID PRIMARY KEY,
  name VARCHAR(24) UNIQUE NOT NULL,
  governorate VARCHAR(40) NOT NULL,
  wilaya VARCHAR(40) NOT NULL,
  token_hash VARCHAR(64) NOT NULL,
  points INTEGER NOT NULL DEFAULT 0,
  weekly_points INTEGER NOT NULL DEFAULT 0,
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0,
  games INTEGER NOT NULL DEFAULT 0,
  badges JSONB NOT NULL DEFAULT '[]'::jsonb,
  friends JSONB NOT NULL DEFAULT '[]'::jsonb,
  blocked JSONB NOT NULL DEFAULT '[]'::jsonb,
  history JSONB NOT NULL DEFAULT '[]'::jsonb,
  last_daily VARCHAR(16),
  last_seen BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS matches (
  id BIGSERIAL PRIMARY KEY,
  room_code VARCHAR(16) NOT NULL,
  game_type VARCHAR(24) NOT NULL,
  player1_id UUID REFERENCES players(id) ON DELETE SET NULL,
  player2_id UUID REFERENCES players(id) ON DELETE SET NULL,
  winner_id UUID REFERENCES players(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reports (
  id BIGSERIAL PRIMARY KEY,
  reporter_id UUID REFERENCES players(id) ON DELETE SET NULL,
  target_id UUID REFERENCES players(id) ON DELETE SET NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_players_points ON players(points DESC);
CREATE INDEX IF NOT EXISTS idx_players_weekly ON players(weekly_points DESC);
CREATE INDEX IF NOT EXISTS idx_players_wilaya ON players(wilaya);
CREATE INDEX IF NOT EXISTS idx_players_gov ON players(governorate);
