--
-- PostgreSQL database dump
--

-- Dumped from database version 17.5 (Debian 17.5-1.pgdg120+1)
-- Dumped by pg_dump version 17.5 (Debian 17.5-1.pgdg120+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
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
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: cognausr
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO cognausr;

--
-- Name: produtos; Type: TABLE; Schema: public; Owner: cognausr
--

CREATE TABLE public.produtos (
    id text NOT NULL,
    name text NOT NULL,
    price double precision NOT NULL,
    quantity integer NOT NULL,
    description text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    image text
);


ALTER TABLE public.produtos OWNER TO cognausr;

--
-- Name: users; Type: TABLE; Schema: public; Owner: cognausr
--

CREATE TABLE public.users (
    id text NOT NULL,
    email text NOT NULL,
    password text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.users OWNER TO cognausr;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: cognausr
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
a35117c8-bf27-4d7b-8d5e-2fa66e60f3b2	ddcdc2c7f38c7a8b68d6465ca3cf0730569e69b5ea4927fe379a275c98891b95	2025-07-31 18:49:24.129901-03	20250731214924_update	\N	\N	2025-07-31 18:49:24.123246-03	1
32ae0ddc-ac3e-455e-8b7b-d84e01b5e893	5761281147b946fe18c57e1b4700e0dfed4e7eb3e535ba0a8aab9cffcec4eb9b	2025-07-31 20:00:16.599623-03	20250731230016_images	\N	\N	2025-07-31 20:00:16.592066-03	1
2e6ff8be-0e79-47ac-b129-c47e6a95bbfd	3cb082b46b05afd90e796ff6ad5501ab18436dc0fae96cef2bd6916fdb05ad30	2025-07-31 20:30:50.15579-03	20250731233050_images	\N	\N	2025-07-31 20:30:50.152065-03	1
643bd180-b80d-467b-9d48-f7b8b41ee864	1a955fd8ddd9a05183c038d730ff81ecfa88a69c0eacfdd5e3b6746596b666a1	2025-07-31 22:30:52.460499-03	20250801013052_create_user	\N	\N	2025-07-31 22:30:52.447406-03	1
75bbd23c-1412-48e3-b269-2fef6914c67e	6518fe6cb61e369c5e86fe88b908fe4c3e41260b9524c83aac6fec255c298beb	2025-08-02 16:53:46.875815-03	20250802195346_float	\N	\N	2025-08-02 16:53:46.863983-03	1
\.


--
-- Data for Name: produtos; Type: TABLE DATA; Schema: public; Owner: cognausr
--

COPY public.produtos (id, name, price, quantity, description, "createdAt", "updatedAt", image) FROM stdin;
ae1fe5f5-66dd-4959-bc19-6ed3a54f51f3	produto02	2354	45	echo foxtrot	2025-07-31 23:40:51.212	2025-07-31 23:40:51.212	https://docs.nestjs.com/assets/logo-small-gradient.svg
50859607-da99-406c-83a2-dcf6e2a8796b	produto03	546	12	bla bla blax xx x x x	2025-07-31 23:41:42.636	2025-07-31 23:41:42.636	https://docs.nestjs.com/assets/logo-small-gradient.svg
469124dc-3dc3-42ba-bacb-294557f504d8	Produto alfa	12	1000	Produto muito bom de exemplo	2025-08-02 19:05:56.494	2025-08-02 19:05:56.494	https://static.preparaenem.com/2024/04/2-paisagem-nos-alpes.jpg
dc8a4e36-9a9f-4ed5-b3a0-899a60b49b5d	Produto alfa	12.32	1000	Produto muito bom de exemplo	2025-08-02 19:59:24.983	2025-08-02 19:59:24.983	https://static.preparaenem.com/2024/04/2-paisagem-nos-alpes.jpg
493a3aaf-67d7-4258-8551-4b833f4ddd98	Produto alfa bravo	12.32	1000	Produto muito bom de exemplo	2025-08-02 19:59:41.143	2025-08-02 19:59:41.143	https://static.preparaenem.com/2024/04/2-paisagem-nos-alpes.jpg
6ca20f37-da9c-41d0-9a5a-93f341314241	Produto alfa bravo	12.32	1000	Produto muito bom de exemplo	2025-08-02 20:03:04.957	2025-08-02 20:03:04.957	https://static.preparaenem.com/2024/04/2-paisagem-nos-alpes.jpg
2b182fe2-47b6-4607-b8a3-d682c20c473d	patata	45.21	123456	patati	2025-08-03 21:48:19.969	2025-08-04 00:45:53.998	https://static.preparaenem.com/2024/04/2-paisagem-nos-alpes.jpg
92c5fd53-360c-4403-8353-461fb2f0c7f8	formulario do produto	123.23	76555	aqui foi enviado do formulario\nverificar como ficou	2025-08-05 20:55:21.218	2025-08-05 20:55:21.218	https://kennydouglas.com.br/wp-content/uploads/2023/07/Fotografia-de-paisagem-guia-comp.webp
3767fe67-9e0f-4f85-b073-1366084cdf7b	entrada de produto	123.12	213	teste  teste tesere 	2025-08-05 21:13:36.249	2025-08-05 21:13:36.249	https://kennydouglas.com.br/wp-content/uploads/2023/07/Fotografia-de-paisagem-guia-comp.webp
2fbfc3e6-6132-43d9-a6ac-96ea6fcfb36e	susy	123.32	1000	alfa bravo charlie	2025-08-05 21:17:59.939	2025-08-05 21:17:59.939	https://kennydouglas.com.br/wp-content/uploads/2023/07/Fotografia-de-paisagem-guia-comp.webp
	alfa bravo charlie	21313	1233312	descrição	2025-08-07 05:18:32.215	2025-08-07 05:18:32.215	https://static.vecteezy.com/ti/fotos-gratis/t2/4125202-panorama-da-noite-ceu-com-nuvens-e-lua-cheia-foto.jpg
0930d501-9852-46aa-a00e-7e5d9ee6b75c	AAAProduto no topo	456.65	123	Praia muito boa	2025-08-07 08:30:13.908	2025-08-07 08:30:13.908	https://s2-casavogue.glbimg.com/YKjCtR8d9N62JhaPVBJmR56qVY8=/0x0:4088x2725/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_d72fd4bf0af74c0c89d27a5a226dbbf8/internal_photos/bs/2024/e/l/wRWga5RLC7eiTW31N3xg/melhores-praias-do-brasil-praia-de-lopes-mendes.jpg
1fac36ae-a99d-416b-a72f-2dce0e50b6a4	Produto hotel	12.32	1000	Produto muito bom de exemplo	2025-08-02 19:59:25.454	2025-08-07 08:39:39.197	https://static.preparaenem.com/2024/04/2-paisagem-nos-alpes.jpg
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: cognausr
--

COPY public.users (id, email, password, "createdAt", "updatedAt") FROM stdin;
52cb85fb-b2e0-411a-920f-9432c681a651	teste@cogna.com	d5cf1a5a499b7e10.3e7dd012192dc57700391043dd86645c22abe9f305d3219437637cb224d5e7fd	2025-08-07 07:35:30.595	2025-08-07 07:35:30.595
253e8aaf-7235-4597-8ce9-4a983c9dd2e6	alfa@alfa.com	289dd73f27a4412f.ef8f6031e09c9ac1d828be2cfa3585c0cb9226af283e46b2172a59c189edcc21	2025-08-07 08:15:03.615	2025-08-07 08:15:03.615
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: cognausr
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: produtos produtos_pkey; Type: CONSTRAINT; Schema: public; Owner: cognausr
--

ALTER TABLE ONLY public.produtos
    ADD CONSTRAINT produtos_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: cognausr
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: cognausr
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- PostgreSQL database dump complete
--

