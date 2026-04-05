import axios from 'axios';
import { CONFIG } from 'src/global-config';

const axiosInstance = axios.create({
  baseURL: CONFIG.serverUrl,
});

export default axiosInstance;
