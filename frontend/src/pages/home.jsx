import { useState, useEffect } from 'react';
import logo from "../assets/logo.png";
import metamaskBtn from "../buttons/metamask.png";

export default function VertiksWalletFlow() {
    const [step, setStep] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [walletAddress, setWalletAddress] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsAnimating(true);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    // Auto-transition logic
    useEffect(() => {
        let timer;

        if (step === 0) {
            // Splash screen - wait 3 seconds
            timer = setTimeout(() => {
                setStep(1);
            }, 3000);
        } else if (step === 1) {
            // Logo with glow - wait 2.5 seconds
            timer = setTimeout(() => {
                setStep(2);
            }, 2500);
        } else if (step === 4) {
            // Connected screen - wait 2 seconds
            timer = setTimeout(() => {
                setStep(5);
            }, 2000);
        }

        return () => clearTimeout(timer);
    }, [step]);

    // MetaMask connection function
    const connectMetaMask = async () => {
        setError('');

        if (typeof window.ethereum === 'undefined') {
            setError('MetaMask is not installed. Please install MetaMask extension.');
            return;
        }

        try {
            // Request wallet connection explicitly every time
            await window.ethereum.request({
                method: 'wallet_requestPermissions',
                params: [{ eth_accounts: {} }],
            });

            // Now get accounts manually
            const accounts = await window.ethereum.request({ method: 'eth_accounts' });

            if (accounts.length > 0) {
                setWalletAddress(accounts[0]);
                setStep(3); // Go to waiting step
                setTimeout(() => setStep(4), 2000);
            } else {
                setError('No accounts found. Please unlock your wallet.');
            }
        } catch (err) {
            if (err.code === 4001) {
                setError('Connection rejected. Please try again.');
            } else {
                setError('Failed to connect. Please try again.');
            }
            console.error('MetaMask connection error:', err);
        }
    };


    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#000',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <header style={{
                padding: '1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{
                    transition: 'all 0.7s',
                    opacity: isAnimating ? 1 : 0
                }}>
                    <img
                        src={logo}
                        alt="Vertiks Logo"
                        style={{
                            width: '2.5rem',
                            height: '2.5rem',
                            objectFit: 'contain',
                            transition: 'all 0.7s',
                            opacity: isAnimating ? 1 : 0
                        }}
                    />
                </div>
                <div style={{
                    fontFamily: 'serif',
                    fontSize: '1.25rem',
                    transition: 'all 0.7s',
                    opacity: isAnimating ? 1 : 0
                }}>
                    vertiks
                </div>
            </header>

            {/* Main Content */}
            <main style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem'
            }}>
                {/* Step 0: Splash */}
                {step === 0 && (
                    <div style={{
                        textAlign: 'center',
                        animation: 'fadeIn 0.6s ease-out forwards'
                    }}>
                        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                            <img
                                src={logo}
                                alt="Vertiks Logo"
                                style={{
                                    width: '8rem',
                                    height: '8rem',
                                    objectFit: 'contain',
                                    transition: 'all 1s',
                                    transform: isAnimating ? 'scale(1)' : 'scale(0.5)',
                                    opacity: isAnimating ? 1 : 0
                                }}
                            />
                        </div>
                        <h1 style={{
                            fontFamily: 'serif',
                            fontSize: '3rem',
                            marginBottom: '3rem',
                            transition: 'all 1s 0.3s',
                            opacity: isAnimating ? 1 : 0,
                            transform: isAnimating ? 'translateY(0)' : 'translateY(1rem)'
                        }}>
                            vertiks
                        </h1>
                    </div>
                )}

                {/* Step 1: Logo with Glow */}
                {step === 1 && (
                    <div style={{
                        textAlign: 'center',
                        animation: 'fadeIn 0.6s ease-out forwards'
                    }}>
                        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                            <img
                                src={logo}
                                alt="Vertiks Logo"
                                style={{
                                    width: '10rem',
                                    height: '10rem',
                                    objectFit: 'contain',
                                    animation: 'greenGlow 2s ease-in-out infinite'
                                }}
                            />
                        </div>
                        <h1 style={{
                            fontFamily: 'serif',
                            fontSize: '3rem'
                        }}>
                            vertiks
                        </h1>
                    </div>
                )}

                {/* Step 2: Connect Wallet */}
                {step === 2 && (
                    <div style={{
                        textAlign: 'center',
                        maxWidth: '32rem',
                        animation: 'fadeIn 0.6s ease-out forwards'
                    }}>
                        <h1 style={{
                            fontFamily: 'serif',
                            fontSize: '3rem',
                            marginBottom: '1.5rem'
                        }}>
                            <span style={{ color: '#4ade80' }}>Connect</span> your wallet
                        </h1>

                        <p style={{
                            color: '#9ca3af',
                            fontSize: '1.125rem',
                            marginBottom: '3rem'
                        }}>
                            To continue, please connect your wallet. <span style={{ color: '#4ade80' }}>Vertiks</span> uses this to verify ownership
                            and store your secure tickets.
                        </p>

                        <button
                            onClick={connectMetaMask}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto',
                                transition: 'transform 0.3s',
                                border: 'none',
                                background: 'transparent',
                                cursor: 'pointer',
                                padding: 0
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <img
                                src={metamaskBtn}
                                alt="Connect with MetaMask"
                                style={{
                                    width: '14rem',
                                    objectFit: 'contain'
                                }}
                            />
                        </button>

                        {error && (
                            <p style={{
                                color: '#ef4444',
                                marginTop: '1rem',
                                fontSize: '0.875rem'
                            }}>
                                {error}
                            </p>
                        )}
                    </div>
                )}

                {/* Step 3: Waiting */}
                {step === 3 && (
                    <div style={{
                        textAlign: 'center',
                        animation: 'fadeIn 0.6s ease-out forwards'
                    }}>
                        <h1 style={{
                            fontFamily: 'serif',
                            fontSize: '3rem',
                            marginBottom: '3rem',
                            color: '#4ade80',
                            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                        }}>
                            Connecting...
                        </h1>
                        <div style={{
                            marginTop: '2rem',
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '0.5rem'
                        }}>
                            <div style={{
                                width: '0.5rem',
                                height: '0.5rem',
                                backgroundColor: '#4ade80',
                                borderRadius: '50%',
                                animation: 'bounce 1s infinite'
                            }}></div>
                            <div style={{
                                width: '0.5rem',
                                height: '0.5rem',
                                backgroundColor: '#4ade80',
                                borderRadius: '50%',
                                animation: 'bounce 1s infinite 0.15s'
                            }}></div>
                            <div style={{
                                width: '0.5rem',
                                height: '0.5rem',
                                backgroundColor: '#4ade80',
                                borderRadius: '50%',
                                animation: 'bounce 1s infinite 0.3s'
                            }}></div>
                        </div>
                    </div>
                )}

                {/* Step 4: Connected */}
                {step === 4 && (
                    <div style={{
                        textAlign: 'center',
                        animation: 'fadeIn 0.6s ease-out forwards'
                    }}>
                        <div style={{
                            marginBottom: '2rem',
                            display: 'flex',
                            justifyContent: 'center'
                        }}>
                            <div style={{ position: 'relative' }}>
                                <div style={{
                                    width: '8rem',
                                    height: '8rem',
                                    backgroundColor: '#4ade80',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    animation: 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
                                }}>
                                    <svg style={{
                                        width: '4rem',
                                        height: '4rem',
                                        color: '#000'
                                    }} fill="none" strokeWidth="3" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '8rem',
                                    height: '8rem',
                                    backgroundColor: '#4ade80',
                                    borderRadius: '50%',
                                    filter: 'blur(2rem)',
                                    opacity: 0.3,
                                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                                }}></div>
                            </div>
                        </div>
                        <h2 style={{
                            fontFamily: 'serif',
                            fontSize: '1.875rem',
                            marginBottom: '1rem'
                        }}>
                            wallet <span style={{ color: '#4ade80' }}>connected</span>
                        </h2>
                        <p style={{
                            color: '#9ca3af',
                            fontSize: '0.875rem',
                            fontFamily: 'monospace'
                        }}>
                            {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                        </p>
                    </div>
                )}

                {/* Step 5: Welcome */}
                {step === 5 && (
                    <div style={{
                        textAlign: 'center',
                        animation: 'fadeIn 0.6s ease-out forwards'
                    }}>
                        <h1 style={{
                            fontFamily: 'serif',
                            fontSize: '3.75rem',
                            marginBottom: '1rem'
                        }}>
                            Welcome to <span style={{ color: '#4ade80' }}>vertiks</span>
                        </h1>
                        <p style={{
                            color: '#9ca3af',
                            fontSize: '1.125rem',
                            marginBottom: '3rem'
                        }}>
                            Your secure ticketing experience starts here
                        </p>
                        <button
                            onClick={() => {
                                setStep(0);
                                setWalletAddress('');
                                setError('');
                            }}
                            style={{
                                marginTop: '3rem',
                                padding: '0.75rem 2rem',
                                backgroundColor: '#4ade80',
                                color: '#000',
                                borderRadius: '9999px',
                                fontWeight: '500',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#86efac'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4ade80'}
                        >
                            Start Over
                        </button>
                    </div>
                )}
            </main>

            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes greenGlow {
                    0%, 100% {
                        filter: drop-shadow(0 0 10px rgba(74, 222, 128, 0.6))
                                drop-shadow(0 0 20px rgba(74, 222, 128, 0.4))
                                drop-shadow(0 0 30px rgba(74, 222, 128, 0.2));
                    }
                    50% {
                        filter: drop-shadow(0 0 20px rgba(74, 222, 128, 0.8))
                                drop-shadow(0 0 40px rgba(74, 222, 128, 0.6))
                                drop-shadow(0 0 60px rgba(74, 222, 128, 0.4));
                    }
                }

                @keyframes scaleIn {
                    from {
                        transform: scale(0);
                        opacity: 0;
                    }
                    to {
                        transform: scale(1);
                        opacity: 1;
                    }
                }

                @keyframes pulse {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.5;
                    }
                }

                @keyframes bounce {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-10px);
                    }
                }
            `}</style>
        </div>
    );
}