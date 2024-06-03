import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const useSocket = (url: string, options: any): Socket | null => {
    const [socket, setSocket] = useState<Socket | null>(null);

    useEffect(() => {
        const socketIo = io(url, options);

        setSocket(socketIo);

        return () => {
            if (socketIo) socketIo.disconnect();
        };
    }, [url, options]);

    return socket;
};

export default useSocket;
