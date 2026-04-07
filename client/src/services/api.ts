import axios from "axios";
import { Article, Property } from "../types";

const normalizeApiBaseUrl = (value?: string) => {
  if (!value) {
    return "/api";
  }

  const normalized = value.trim().replace(/\/+$/, "");
  return normalized || "/api";
};

const API_URL = import.meta.env.DEV
  ? "/api"
  : normalizeApiBaseUrl(import.meta.env.VITE_API_URL);

const normalizePropertyList = (payload: unknown): Property[] => {
  if (Array.isArray(payload)) {
    return payload as Property[];
  }

  if (
    payload &&
    typeof payload === "object" &&
    Array.isArray((payload as { items?: Property[] }).items)
  ) {
    return (payload as { items: Property[] }).items;
  }

  return [];
};

export interface CollectionResponse<T> {
  data: T[];
  total: number;
  page?: number;
  totalPages?: number;
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("vietthang_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("vietthang_token");
    }
    return Promise.reject(error);
  }
);

const normalizeCollectionResponse = <T>(
  payload: unknown
): CollectionResponse<T> => {
  if (Array.isArray(payload)) {
    return {
      data: payload,
      total: payload.length,
      page: 1,
      totalPages: payload.length > 0 ? 1 : 0,
    };
  }

  if (
    payload &&
    typeof payload === "object" &&
    Array.isArray((payload as CollectionResponse<T>).data)
  ) {
    const normalized = payload as CollectionResponse<T>;
    return {
      data: normalized.data,
      total:
        typeof normalized.total === "number"
          ? normalized.total
          : normalized.data.length,
      page: normalized.page,
      totalPages: normalized.totalPages,
    };
  }

  return {
    data: [],
    total: 0,
    page: 1,
    totalPages: 0,
  };
};

export const authService = {
  login: async (credentials: any) => {
    const response = await api.post("/login", credentials);
    return response.data;
  },
  register: async (userData: any) => {
    const response = await api.post("/register", userData);
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get("/profile");
    return response.data;
  },
};

export const propertyService = {
  getProperties: async (params?: any) => {
    const response = await api.get("/properties", { params });
    return normalizeCollectionResponse<Property>(response.data);
  },
  getProperty: async (id: number | string) => {
    const response = await api.get(`/properties/${id}`);
    return response.data;
  },
};

export const wishlistService = {
  getWishlist: async () => {
    const response = await api.get("/wishlist");
    return response.data;
  },
  toggle: async (propertyId: number | string) => {
    const response = await api.post("/wishlist/toggle", { propertyId });
    return response.data;
  },
};

export const cartService = {
  getCart: async () => {
    const response = await api.get("/cart");
    return normalizePropertyList(response.data);
  },
  add: async (propertyId: number | string) => {
    const response = await api.post("/cart/add", { propertyId });
    return response.data;
  },
  remove: async (propertyId: number | string) => {
    const response = await api.post("/cart/remove", { propertyId });
    return response.data;
  },
  clear: async () => {
    const response = await api.post("/cart/clear");
    return response.data;
  },
  checkout: async () => {
    const response = await api.post("/cart/checkout");
    return response.data;
  },
};

export const contactService = {
  sendRequest: async (data: any) => {
    const response = await api.post("/contact", data);
    return response.data;
  },
};

export const newsService = {
  getArticles: async (params?: any) => {
    const response = await api.get("/articles", { params });
    return normalizeCollectionResponse<Article>(response.data);
  },
  getArticleById: async (id: number | string) => {
    const response = await api.get(`/articles/${id}`);
    return response.data;
  },
};

export default api;
