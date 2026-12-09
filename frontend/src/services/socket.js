import { io } from "socket.io-client";

//Connect React to backend
const socket = io(import.meta.env.VITE_SOCKET_URL,{
    withCredentials: true
});
//Connect to backend
    socket.on("connect",()=>{
      console.log("Connected to server:",socket.id)
    });

    //Check connection error
    socket.on("connect_error",(error)=>{
      console.log("Connection error:",error.message);
    });

export default socket;