# Versioned Route Handlers

Create one directory for each approved resource and materialize [the route outline](route.ts.template) as a project-specific route.ts only after contract review. See [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers). A handler should parse and validate inputs, apply the required access rules, call the server service, and send the documented result. Don't add an endpoint for a placeholder resource.
