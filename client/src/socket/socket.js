import { io } from "socket.io-client";

const URL = "https://real-time-collaboration-zp8k.onrender.com";
// const URL = 'http://localhost:5000';
const socket = io(URL);

export default socket;
