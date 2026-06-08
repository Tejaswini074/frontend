import axios from "axios";
import Constants from "expo-constants";

const debuggerHost = Constants.manifest?.debuggerHost as string | undefined;
const host = debuggerHost ? debuggerHost.split(":")[0] : "localhost";

export const api = axios.create({
  baseURL: `http://${host}:5000`,
  timeout: 10000,
});
