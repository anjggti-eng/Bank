
// Mock Facial Recognition Service
// This component would use webcam in a real app, but for now it simulates
// the capture and verification process with a high-fidelity UI.

import React, { useEffect, useState, useRef } from 'react';
import { Camera, CheckCircle, XCircle } from 'lucide-react';

interface FaceAuthProps {
    onSuccess: () => void;
    onFailure: () => void;
}

const FaceAuth: React.FC<FaceAuthProps> = ({ onSuccess, onFailure }) => {
    const [status, setStatus] = useState<'scanning' | 'verifying' | 'success' | 'failure'>('scanning');

    useEffect(() => {
        // Step 1: Scanning (UI Simulation)
        const scanTimer = setTimeout(() => {
            setStatus('verifying');
        }, 2000);

        // Step 2: Verification (Mock API call)
        const verifyTimer = setTimeout(() => {
            // 90% Success chance for demo happiness
            const success = Math.random() > 0.1;
            setStatus(success ? 'success' : 'failure');

            if (success) setTimeout(onSuccess, 1000);
            else setTimeout(onFailure, 1000);

        }, 4000);

        return () => {
            clearTimeout(scanTimer);
            clearTimeout(verifyTimer);
        };
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-6 space-y-6">
            <div className="relative">
                {/* Camera Frame */}
                <div className={`w-64 h-64 rounded-full border-4 overflow-hidden relative ${status === 'success' ? 'border-green-500' :
                        status === 'failure' ? 'border-red-500' : 'border-indigo-500'
                    }`}>
                    <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                        <Camera size={48} className="text-slate-400" />
                        {/* Overlay Scanning Effect */}
                        {status === 'scanning' && (
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent w-full h-full animate-[scan_2s_ease-in-out_infinite]"></div>
                        )}
                    </div>
                </div>

                {/* Status Indicator Icon */}
                <div className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg">
                    {status === 'scanning' && <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-500 rounded-full animate-spin"></div>}
                    {status === 'verifying' && <div className="w-8 h-8 border-4 border-yellow-200 border-t-yellow-500 rounded-full animate-spin"></div>}
                    {status === 'success' && <CheckCircle className="w-8 h-8 text-green-500" />}
                    {status === 'failure' && <XCircle className="w-8 h-8 text-red-500" />}
                </div>
            </div>

            <div className="text-center">
                <h3 className="font-bold text-lg text-slate-800">
                    {status === 'scanning' && "Center your face"}
                    {status === 'verifying' && "Verifying identity..."}
                    {status === 'success' && "Identity Confirmed"}
                    {status === 'failure' && "Verification Failed"}
                </h3>
                <p className="text-slate-500 text-sm">
                    {status === 'scanning' && "Make sure you have good lighting"}
                    {status === 'verifying' && "Please wait a moment"}
                </p>
            </div>
        </div>
    );
};

export default FaceAuth;
