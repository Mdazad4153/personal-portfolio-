import React from 'react';
import { useData } from '../../context/DataContext.tsx';
import { CheckCircleIcon, XCircleIcon, XIcon } from './Icons.tsx';

const Toast: React.FC = () => {
    const { toast, setToast } = useData();

    if (!toast) return null;

    const isSuccess = toast.type === 'success';
    
    const theme = {
        success: {
            bg: 'bg-green-500',
            icon: <CheckCircleIcon />,
        },
        error: {
            bg: 'bg-red-500',
            icon: <XCircleIcon />,
        }
    };

    const currentTheme = theme[toast.type];
    
    return (
        <div className={`fixed top-5 right-5 z-[100] flex items-center p-4 rounded-lg shadow-2xl text-white ${currentTheme.bg} animate-slide-in-right`}>
            {currentTheme.icon}
            <p className="ml-3 font-medium text-sm">{toast.message}</p>
            <button onClick={() => setToast(null)} className="ml-4 -mr-2 p-1.5 rounded-md hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white">
                <XIcon />
            </button>
        </div>
    );
};
export default Toast;