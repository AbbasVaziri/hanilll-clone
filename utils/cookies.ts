// Vanilla JavaScript cookie functions for better compatibility
const getCookie = (name: string): string | undefined => {
  if (typeof document === "undefined") return undefined;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const result = parts.pop()?.split(";").shift();
    return result;
  }
  return undefined;
};

const setCookie = (name: string, value: string, options: any = {}) => {
  if (typeof document === "undefined") return;

  let cookie = `${name}=${value}`;

  if (options.path) cookie += `; path=${options.path}`;
  if (options.domain) cookie += `; domain=${options.domain}`;
  if (options.secure) cookie += "; secure";
  if (options.sameSite) cookie += `; samesite=${options.sameSite}`;
  if (options.maxAge) cookie += `; max-age=${options.maxAge}`;

  document.cookie = cookie;
};

const deleteCookie = (name: string, options: any = {}) => {
  if (typeof document === "undefined") return;

  setCookie(name, "", { ...options, maxAge: -1 });
};

const getCookieConfig = () => {
  return {
    path: "/",
    // domain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN, // Commented out for local development
    // secure: process.env.NODE_ENV === "production", // Commented out for local development
    sameSite: "lax" as const, // Changed from "strict" to "lax" for local development
    maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
  };
};

export const setAuthToken = (token: string) => {
  setCookie("auth_token", token, getCookieConfig());
};

export const removeAuthToken = () => {
  deleteCookie("auth_token", getCookieConfig());
};

export const getAuthToken = () => {
  const token = getCookie("auth_token");
  return token;
};

// Functions for managing temporary tokens in localStorage
export const setTempAuthToken = (token: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("temp_auth_token", token);
  }
};

export const getTempAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("temp_auth_token");
  }
  return null;
};

export const removeTempAuthToken = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("temp_auth_token");
  }
};

// Functions for storing and retrieving previous page URL
export const setPreviousPage = (url: string) => {
  setCookie("previous_page", url, {
    path: "/",
    maxAge: 60 * 60, // 1 hour
  });
};

export const getPreviousPage = () => {
  return getCookie("previous_page");
};

export const removePreviousPage = () => {
  deleteCookie("previous_page", {
    path: "/",
  });
};
