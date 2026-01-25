import React, { useState, useRef } from 'react';
import { Eye, EyeOff, ChevronLeft, X, Wrench } from 'lucide-react';

const CoinpaySignup = () => {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const codeInputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleCodeChange = (index: number, value: string | any[]) => {
    if (typeof value === 'string' && value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
      
      if (value && index < 5) {
        codeInputs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      codeInputs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-black rounded-3xl overflow-hidden" style={{ height: '812px', maxHeight: '90vh' }}>
        {/* Status Bar */}
        <div className="px-6 pt-3 pb-2 flex items-center justify-between text-xs">
          <span>9:41</span>
          <div className="w-24 h-6 bg-black rounded-full border border-gray-800"></div>
          <div className="flex gap-1 items-center">
            <div className="w-3 h-2.5 border border-white rounded-sm"></div>
            <span>100%</span>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="px-6 py-3">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="text-blue-500">
              <ChevronLeft size={28} />
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="px-6 pb-8 flex flex-col" style={{ height: 'calc(100% - 88px)' }}>
          {/* Step 1: Welcome Screen */}
          {step === 1 && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="relative h-32 w-32 mb-8">
                  <svg viewBox="0 0 120 120" className="absolute inset-0 opacity-80">
                    <rect x="25" y="30" width="35" height="50" rx="4" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(-15 42.5 55)" />
                    <rect x="42" y="30" width="35" height="50" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
                    <rect x="59" y="30" width="35" height="50" rx="4" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(15 76.5 55)" />
                    <circle cx="59.5" cy="45" r="8" fill="currentColor" />
                    <rect x="52.5" y="53" width="14" height="3" rx="1.5" fill="#3B82F6" />
                    <circle cx="30" cy="40" r="5" fill="currentColor" opacity="0.5" />
                    <circle cx="20" cy="60" r="5" fill="currentColor" opacity="0.5" />
                  </svg>
                </div>
                
                <h1 className="text-3xl font-bold mb-1">Create your</h1>
                <h1 className="text-3xl font-bold mb-6">Coinpay account</h1>
                <p className="text-gray-400 text-center text-sm px-8 leading-5">
                  Coinpay is a powerful tool that allows you to easily send, receive, and track all your transactions.
                </p>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full transition"
                >
                  Sign up
                </button>
                <button className="w-full bg-transparent border border-gray-700 hover:border-gray-600 text-white font-semibold py-4 rounded-full transition">
                  Log in
                </button>
                <p className="text-xs text-gray-500 text-center mt-4 px-4">
                  By continuing you accept our{' '}
                  <span className="underline">Terms of Service</span> and{' '}
                  <span className="underline">Privacy Policy</span>
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Create Account */}
          {step === 2 && (
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Create an Account</h2>
                <p className="text-gray-400 text-sm mb-6">Enter your mobile number to verify your account</p>
                
                <div className="space-y-5">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Phone</label>
                    <div className="flex gap-2">
                      <div className="bg-gray-800 rounded-xl px-3 py-3.5 flex items-center gap-2">
                        <span className="text-xl">🇧🇩</span>
                        <span className="text-white">+880</span>
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Mobile number"
                        className="flex-1 bg-gray-800 rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-gray-800 rounded-xl px-4 py-3.5 pr-12 outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
                      />
                      <button
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setStep(3)}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-4 rounded-full transition"
              >
                Sign up
              </button>
            </div>
          )}

          {/* Step 3: Code Verification */}
          {step === 3 && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex-1 flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold mb-2 text-center">Confirm your phone</h2>
                <p className="text-gray-400 text-sm mb-10 text-center">
                  We sent 6 digits code to +880 1720 84 87 67
                </p>
                
                <div className="flex gap-3 mb-10">
                  {code.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (codeInputs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleCodeChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-12 h-12 bg-gray-800 rounded-xl text-center text-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500 text-white"
                    />
                  ))}
                </div>

                <button className="text-sm">
                  <span className="text-blue-500">Didn't get a code? </span>
                  <span className="text-blue-500 font-semibold">Resend</span>
                </button>
              </div>

              <button 
                onClick={() => setStep(4)}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-4 rounded-full transition"
              >
                Verify Your Number
              </button>
            </div>
          )}

          {/* Step 4: Phone Verification Confirmation */}
          {step === 4 && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex-1 flex flex-col items-center justify-center relative">
                <button onClick={() => setStep(3)} className="absolute top-0 right-0 text-gray-400 hover:text-gray-300">
                  <X size={24} />
                </button>
                
                <div className="w-32 h-32 bg-gray-800 rounded-full flex items-center justify-center mb-8">
                  <Wrench size={48} className="text-gray-500" />
                </div>

                <h2 className="text-xl font-bold mb-1 text-center">Verify your phone number</h2>
                <h2 className="text-xl font-bold mb-4 text-center">before we send code</h2>
                <p className="text-gray-400 text-sm mb-8 text-center">
                  Is this correct? <span className="text-white">+880 1945 88 74 09</span>
                </p>

                <div className="w-full space-y-3 mb-8">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full transition">
                    Yes
                  </button>
                  <button className="w-full bg-transparent border border-gray-700 hover:border-gray-600 text-white font-semibold py-4 rounded-full transition">
                    No
                  </button>
                </div>
              </div>

              <button 
                onClick={() => setStep(5)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full transition"
              >
                Sign up
              </button>
            </div>
          )}

          {/* Step 5: Alternative Code Entry */}
          {step === 5 && (
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex-1 flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold mb-2 text-center">Confirm your phone</h2>
                <p className="text-gray-400 text-sm mb-10 text-center">
                  We sent 6 digits code to +880 1720 84 87 67
                </p>
                
                <div className="grid grid-cols-3 gap-6 w-60 mb-10">
                  {[4, 2, 9, 6, 7, 1].map((num, i) => (
                    <div key={i} className="flex items-center justify-center">
                      <span className="text-3xl font-semibold">{num}</span>
                    </div>
                  ))}
                </div>

                <button className="text-sm">
                  <span className="text-blue-500">Didn't get a code? </span>
                  <span className="text-blue-500 font-semibold">Resend</span>
                </button>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full transition">
                Verify Your Number
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoinpaySignup;