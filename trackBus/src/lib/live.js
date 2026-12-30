import { io } from 'socket.io-client';

let socket;

export function getSocket() {
    if (!socket) {
        socket = io(
            import.meta.env.VITE_SOCKET_URL || 'https://trackbus-backend-zxp1.onrender.com',
            // import.meta.env.VITE_SOCKET_URL || 'https://trackbus-backend-zxp1.onrender.com',
            {
                autoConnect: false,
                auth: {
                    token: localStorage.getItem('trackbus-token')
                }
            }
        );
    }

    socket.auth = {
        token: localStorage.getItem('trackbus-token')
    };

    if (!socket.connected) {
        socket.connect();
    }

    return socket;
}

export function disconnectSocket() {
    if (socket) {
        socket.disconnect();
        socket = undefined;
    }
}