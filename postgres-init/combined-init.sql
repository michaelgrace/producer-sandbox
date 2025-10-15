-- Combined initialization script - exact copies of working schemas

-- Create vector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- ======================
-- AUTHENTICATION SCHEMA (from Drizzle)
-- ======================
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
);

-- Insert sample users
INSERT INTO users (name, age, email) VALUES 
    ('Alice', 30, 'alice@example.com'),
    ('Bob', 25, 'bob@example.com')
ON CONFLICT (email) DO NOTHING;

-- ======================
-- TRW SCHEMA (exact copy from trw-schema.sql)
-- ======================
CREATE SCHEMA IF NOT EXISTS trw_postgres;
SET search_path TO trw_postgres;

-- Create tables if they don't exist
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS transcripts (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    original_content TEXT NOT NULL,
    processed_content TEXT NOT NULL,
    format_style VARCHAR(50),
    source_type VARCHAR(50) DEFAULT 'transcript',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE transcripts ADD COLUMN IF NOT EXISTS source_type VARCHAR(50) DEFAULT 'transcript';

CREATE TABLE IF NOT EXISTS post_ideas (
    id SERIAL PRIMARY KEY,
    transcript_id INTEGER REFERENCES transcripts(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE post_ideas ADD CONSTRAINT unique_transcript_post_ideas UNIQUE (transcript_id);

CREATE TABLE IF NOT EXISTS rewrites (
    id SERIAL PRIMARY KEY,
    transcript_id INTEGER REFERENCES transcripts(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    options TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add transcript metadata table
CREATE TABLE IF NOT EXISTS transcript_metadata (
    transcript_id INTEGER PRIMARY KEY REFERENCES transcripts(id) ON DELETE CASCADE,
    topics JSONB,
    keywords JSONB,
    sentiment JSONB,
    tags JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add analytics table
CREATE TABLE IF NOT EXISTS analytics (
    id SERIAL PRIMARY KEY,
    transcript_id INTEGER REFERENCES transcripts(id) ON DELETE CASCADE,
    action_type VARCHAR(50) NOT NULL,
    action_details JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_transcripts_created_at ON transcripts(created_at);
CREATE INDEX IF NOT EXISTS idx_post_ideas_transcript_id ON post_ideas(transcript_id);
CREATE INDEX IF NOT EXISTS idx_rewrites_transcript_id ON rewrites(transcript_id);
CREATE INDEX IF NOT EXISTS idx_topics ON transcript_metadata USING gin (topics);
CREATE INDEX IF NOT EXISTS idx_keywords ON transcript_metadata USING gin (keywords);
CREATE INDEX IF NOT EXISTS idx_tags ON transcript_metadata USING gin (tags);
CREATE INDEX IF NOT EXISTS idx_analytics_transcript_id ON analytics(transcript_id);
CREATE INDEX IF NOT EXISTS idx_analytics_action_type ON analytics(action_type);

-- ======================
-- TTV SCHEMA (exact copy from ttv-schema.sql with devuser)
-- ======================
CREATE SCHEMA IF NOT EXISTS ttv_postgres;
SET search_path TO ttv_postgres;

-- PostgreSQL database dump

-- Dumped from database version 15.12 (Debian 15.12-1.pgdg120+1)
-- Dumped by pg_dump version 15.12 (Debian 15.12-1.pgdg120+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
-- SELECT pg_catalog.set_config('search_path', '', false); what impact will this have?
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

-- Name: pexels_cache; Type: TABLE; Schema: ttv_postgres; Owner: devuser

CREATE TABLE pexels_cache (
    id integer NOT NULL,
    video_name text NOT NULL,
    theme text,
    topic text,
    aspect_ratio text,
    query text,
    response jsonb,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE pexels_cache OWNER TO devuser;

-- Name: pexels_cache_id_seq; Type: SEQUENCE; Schema: ttv_postgres; Owner: devuser

CREATE SEQUENCE pexels_cache_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER TABLE pexels_cache_id_seq OWNER TO devuser;

-- Name: pexels_cache_id_seq; Type: SEQUENCE OWNED BY; Schema: ttv_postgres; Owner: devuser

ALTER SEQUENCE pexels_cache_id_seq OWNED BY pexels_cache.id;

-- Name: pexels_cache id; Type: DEFAULT; Schema: ttv_postgres; Owner: devuser

ALTER TABLE ONLY pexels_cache ALTER COLUMN id SET DEFAULT nextval('pexels_cache_id_seq'::regclass);

-- Name: pexels_cache pexels_cache_pkey; Type: CONSTRAINT; Schema: ttv_postgres; Owner: devuser

ALTER TABLE ONLY pexels_cache
    ADD CONSTRAINT pexels_cache_pkey PRIMARY KEY (id);

-- PostgreSQL database dump complete

-- Reset search path
SET search_path TO public;
