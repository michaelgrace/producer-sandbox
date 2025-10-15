CREATE SCHEMA IF NOT EXISTS ttv_postgres;
SET search_path TO ttv_postgres;

--
-- PostgreSQL database dump
--

-- Dumped from database version 15.12 (Debian 15.12-1.pgdg120+1)
-- Dumped by pg_dump version 15.12 (Debian 15.12-1.pgdg120+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: pexels_cache; Type: TABLE; Schema: ttv_postgres; Owner: devuser
--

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

--
-- Name: pexels_cache_id_seq; Type: SEQUENCE; Schema: ttv_postgres; Owner: devuser
--

CREATE SEQUENCE pexels_cache_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER TABLE pexels_cache_id_seq OWNER TO devuser;

--
-- Name: pexels_cache_id_seq; Type: SEQUENCE OWNED BY; Schema: ttv_postgres; Owner: devuser
--

ALTER SEQUENCE pexels_cache_id_seq OWNED BY pexels_cache.id;

--
-- Name: pexels_cache id; Type: DEFAULT; Schema: ttv_postgres; Owner: devuser
--

ALTER TABLE ONLY pexels_cache ALTER COLUMN id SET DEFAULT nextval('pexels_cache_id_seq'::regclass);

--
-- Name: pexels_cache pexels_cache_pkey; Type: CONSTRAINT; Schema: ttv_postgres; Owner: devuser
--

ALTER TABLE ONLY pexels_cache
    ADD CONSTRAINT pexels_cache_pkey PRIMARY KEY (id);

--
-- PostgreSQL database dump complete
--

