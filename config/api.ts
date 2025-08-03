// ------------------------------------------------ RUTAS DE LA API --------------------------------------------------

const BASE_URL = "http://localhost:3000";
const BASE_URL_DEV = "https://spotify-backend-production-20df.up.railway.app";

const API_ROUTES = {
  auth: {
    LOGIN: `${BASE_URL}/user/login`,
    REGISTER: `${BASE_URL}/user/create`,

    LOGIN_DEV: `${BASE_URL_DEV}/user/login`,
    REGISTER_DEV: `${BASE_URL_DEV}/user/create`,
  },
  user: {
    DELETE_USER: `${BASE_URL}/user`,
    DELETE_USER_DEV: `${BASE_URL_DEV}/user`,
  },
};

export { BASE_URL, API_ROUTES };
