/*
  # Create Quizzes Table for AI Wiki Quiz Generator

  1. New Tables
    - `quizzes`
      - `id` (uuid, primary key) - Unique identifier for each quiz
      - `url` (text, unique) - Wikipedia URL used to generate the quiz
      - `title` (text) - Title of the Wikipedia article
      - `date_generated` (timestamptz) - When the quiz was created
      - `scraped_content` (text) - Original Wikipedia content (optional)
      - `full_quiz_data` (jsonb) - Complete quiz data including questions, summary, entities
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on `quizzes` table
    - Add policy for public read access (since this is a demo app)
    - Add policy for public insert access (for quiz generation)

  3. Notes
    - Using JSONB for flexible quiz data storage
    - URL is unique to prevent duplicate quiz generation
    - Indexes added for performance on common queries
*/

CREATE TABLE IF NOT EXISTS quizzes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url text UNIQUE NOT NULL,
  title text NOT NULL,
  date_generated timestamptz DEFAULT now() NOT NULL,
  scraped_content text,
  full_quiz_data jsonb NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view quizzes"
  ON quizzes
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create quizzes"
  ON quizzes
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_quizzes_date_generated ON quizzes(date_generated DESC);
CREATE INDEX IF NOT EXISTS idx_quizzes_url ON quizzes(url);
