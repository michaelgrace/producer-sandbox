Certainly! Here’s a side-by-side comparison of **Nginx** and **Kong**, followed by an explanation of why putting Nginx in front of Kong is often the best practice.

---

### Nginx vs Kong: Feature Comparison

| Feature                  | Nginx                                   | Kong (with plugins)                      |
|--------------------------|-----------------------------------------|------------------------------------------|
| **Reverse Proxy**        | Yes                                     | Yes                                      |
| **Load Balancing**       | Yes                                     | Yes (via upstreams/services)             |
| **SSL/TLS Termination**  | Yes (mature, flexible)                  | Yes (Enterprise, or via plugin)          |
| **Static File Serving**  | Yes (very efficient)                    | No                                       |
| **API Gateway**          | No (basic routing only)                 | Yes (core purpose)                       |
| **Authentication**       | Basic (via modules)                     | Yes (JWT, OAuth2, Key Auth plugins, etc) |
| **Rate Limiting**        | Basic (via modules)                     | Yes (plugins, more API-focused)          |
| **Logging**              | Yes (access/error logs)                 | Yes (plugins, API analytics)             |
| **WebSockets**           | Yes                                     | Yes                                      |
| **Caching**              | Yes (HTTP, static assets)               | No                                       |
| **gRPC Support**         | Yes (recent versions)                   | Yes                                      |
| **Configuration**        | File-based (nginx.conf)                 | Admin API, declarative config, DB        |
| **Extensibility**        | Modules, Lua scripts                    | Plugins (Lua, Go, JS in Enterprise)      |
| **Static Asset Delivery**| Yes                                     | No                                       |

---

### Why Nginx in Front of Kong is Best Practice

**1. SSL/TLS Termination**
- Nginx is highly optimized for handling SSL/TLS, including advanced features like SNI, OCSP stapling, and automatic certificate renewal (with Certbot).
- Offloading SSL from Kong reduces its load and complexity.

**2. Static File Serving**
- Nginx can serve static assets (images, JS, CSS) directly, bypassing Kong and your backend, which is much more efficient.

**3. Security Layer**
- Nginx can filter out unwanted traffic, block malicious requests, and provide an extra layer of DDoS protection before requests reach Kong.

**4. Flexibility**
- Nginx can route different domains/subdomains to different services (e.g., static site, Kong, admin tools).
- You can use Nginx’s mature rewrite and redirect rules for legacy URLs or SEO.

**5. Performance**
- Nginx is extremely fast and lightweight for handling large numbers of concurrent connections, especially for static content and SSL.

**6. Kong Focus**
- Kong can focus on what it does best: API gateway features like authentication, rate limiting, request transformation, and analytics.

---

### Typical Production Flow

```
[Internet]
     |
     v
 [Nginx]  <-- SSL termination, static files, security filtering
     |
     v
   [Kong]  <-- API gateway: JWT validation, rate limiting, routing to services
     |
     v
[Backend Services] (FastAPI, etc.)
```

---

### Summary

- **Nginx**: Handles SSL, static files, and acts as a first line of defense.
- **Kong**: Handles API-specific logic, authentication, and routing to your backend.
- **Best Practice**: Use Nginx in front of Kong for maximum flexibility, performance, and security.

This layered approach is widely used in production for robust, scalable, and secure deployments.


5/26/2025 

Looking at your comment about the `SELECT pg_catalog.set_config('search_path', '', false);` line:

**Impact of that line:**
- It would clear the search path, making PostgreSQL unable to find the schema to create tables in
- This is why you got the "no schema has been selected to create in" error
- By commenting it out, you fixed the issue

Your setup is now complete and working correctly:

✅ **Combined database** with all 3 schemas  
✅ **Authentication schema** (public) with users table  
✅ **TRW schema** (trw_postgres) with transcript-related tables  
✅ **TTV schema** (ttv_postgres) with pexels_cache table  
✅ **pgAdmin** auto-configured with servers.json  
✅ **Vector extension** installed  
✅ **All ownership** set to devuser  

Your database is ready to use with all three applications:
- **Drizzle auth** → public.users
- **TRW API** → trw_postgres schema tables
- **TTV API** → ttv_postgres.pexels_cache

No further changes needed unless you want to add more tables to any of the schemas later.
