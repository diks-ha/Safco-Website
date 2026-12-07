// import { NextRequest, NextResponse } from "next/server";
// import jwt from "jsonwebtoken";
// import Cookies from "@/node_modules/@types/js-cookie";
// import { verifyToken } from "./helper/verifyToken";

// const allowedOrigin = process.env.CLIENT_URL || "http://localhost:3000";

// export async function middleware(req: NextRequest) {
//   const response = NextResponse.next();

//   response.headers.set("Access-Control-Allow-Origin", allowedOrigin);

//   response.headers.set(
//     "Access-Control-Allow-Methods",
//     "GET, POST, PUT, PATCH, DELETE, OPTIONS",
//   );

//   response.headers.set(
//     "Access-Control-Allow-Headers",
//     "Content-Type, Authorization",
//   );

//   // Preflight request
//   if (req.method === "OPTIONS") {
//     return new NextResponse(null, {
//       status: 204,
//       headers: response.headers,
//     });
//   }

//   const token = (req.cookies.get("token")?.value as string);

//   const verify = await verifyToken(token);

//   if (!verify) {
//     return NextResponse.redirect(new URL("/login", req.url));
//   }

//   return response;
// }

// export const config = {
//   matcher: ["/api/((?!admins/login$).*)","/", "/collections","/products","/queries","/blogs"],
// };

import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "./helper/verifyToken";

const allowedOrigin = process.env.CLIENT_URL || "http://localhost:3000";

/* Public API endpoints */
const PUBLIC_API = [
  {
    path: "/api/admins/login",
    methods: ["POST"],
  },
  {
    path: "/api/products",
    methods: ["GET"],
  },
  {
    path: "/api/collections",
    methods: ["GET"],
  },
  {
    path: "/api/blogs",
    methods: ["GET"],
  },
   { path: "/api/subcategories", methods: ["GET"] },
   
];

/**
 * Check API route public hai ya nahi
 */
function isPublicApi(pathname: string, method: string) {
  return PUBLIC_API.some((route) => {
    return pathname === route.path && route.methods.includes(method);
  });
}

/**
 * CORS headers
 */
function setCorsHeaders(response: NextResponse) {
  response.headers.set("Access-Control-Allow-Origin", allowedOrigin);

  response.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  );

  response.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization",
  );

  response.headers.set("Access-Control-Allow-Credentials", "true");

  return response;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const method = req.method;

  /**
   * -------------------------
   * CORS / Preflight
   * -------------------------
   */
  if (method === "OPTIONS") {
    return setCorsHeaders(
      new NextResponse(null, {
        status: 204,
      }),
    );
  }

  /**
   * -------------------------
   * API REQUEST
   * -------------------------
   */
  if (pathname.startsWith("/api/")) {
    // Public API
    if (isPublicApi(pathname, method)) {
      return setCorsHeaders(NextResponse.next());
    }

    // Protected API
    const token = req.cookies.get("token")?.value;

    if (!token) {
      return setCorsHeaders(
        NextResponse.json(
          {
            success: false,
            message: "Unauthorized",
          },
          { status: 401 },
        ),
      );
    }

    const isValidToken = await verifyToken(token);

    if (!isValidToken) {
      return setCorsHeaders(
        NextResponse.json(
          {
            success: false,
            message: "Invalid or expired token",
          },
          { status: 401 },
        ),
      );
    }

    return setCorsHeaders(NextResponse.next());
  }

  // Protected frontend pages
  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const isValidToken = await verifyToken(token);

  if (!isValidToken) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/:path*",
    "/",
    "/collections",
    "/products",
    "/queries",
    "/blogs",
  ],
};
