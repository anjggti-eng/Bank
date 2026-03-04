import React, { useState, useEffect } from 'react';
import { Fingerprint, Lock, ShieldCheck, X } from 'lucide-react';
import { SecurityService } from '../services/SecurityService';

interface SecurityModalProps {
    isOpen: boolean;
    onClose: () => void;
    onVerified: () => void;
    title?: string;
}

const SecurityModal: React.FC<SecurityModalProps> = ({ isOpen, onClose, onVerified, title = "Security Check" }) => {
    const [step, setStep] = useState<'bio' | 'pin'>('bio');
    const [pin, setPin] = useState('');
    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setStep('bio');
            setPin('');
            setError(false);
            // Auto-trigger biometrics for better UX
            handleBiometric();
        }
    }, [isOpen]);

    const handleBiometric = async () => {
        setIsLoading(true);
        const success = await SecurityService.requestBiometricAuth();
        setIsLoading(false);
        if (success) {
            onVerified();
        } else {
            setStep('pin'); // Fallback to PIN
        }
    };

    const handlePinSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock PIN check: 1234
        if (pin === '1234') {
            onVerified();
        } else {
            setError(true);
            setPin('');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>

            <div className="bg-white w-full max-w-sm rounded-t-[40px] sm:rounded-[40px] p-8 z-10 animate-in slide-in-from-bottom duration-300 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-black text-xl text-slate-800">{title}</h3>
                    <button onClick={onClose} className="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200"><X size={20} /></button>
                </div>

                <div className="flex flex-col items-center gap-6 py-4">
                    {step === 'bio' ? (
                        <>
                            <div className={`w-24 h-24 rounded-full flex items-center justify-center ${isLoading ? 'bg-indigo-50 text-indigo-400' : 'bg-indigo-100 text-indigo-600'} transition-colors relative`}>
                                <Fingerprint size={48} className={isLoading ? 'animate-pulse' : ''} />
                                {isLoading && <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>}
                            </div>
                            <p className="text-center text-slate-500 font-medium">Touch sensor to verify</p>
                            <button onClick={() => setStep('pin')} className="text-sm font-bold text-indigo-600">Use Simulator PIN</button>
                        </>
                    ) : (
                        <form onSubmit={handlePinSubmit} className="w-full space-y-4">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-slate-100 rounded-2xl mx-auto flex items-center justify-center text-slate-800 mb-4">
                                    <Lock size={32} />
                                </div>
                                <p className="text-slate-500 mb-4">Enter your 4-digit PIN</p>
                            </div>

                            <input
                                type="password"
                                maxLength={4}
                                value={pin}
                                onChange={(e) => { setPin(e.target.value); setError(false); }}
                                className={`w-full h-16 text-center text-3xl font-black rounded-2xl border-2 outline-none tracking-[1em] ${error ? 'border-red-500 bg-red-50 text-red-600' : 'border-slate-200 bg-slate-50 focus:border-indigo-500 focus:bg-white'}`}
                                placeholder="••••"
                                autoFocus
                            />
                            {error && <p className="text-center text-red-500 font-bold text-sm">Incorrect PIN (Try 1234)</p>}

                            <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">
                                Unlock
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SecurityModal;
