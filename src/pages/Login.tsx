import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Key, Mail, ShieldAlert, Award } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useToast } from '../hooks/useToast';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoFill = (role: 'Administrator' | 'Executive') => {
    if (role === 'Administrator') {
      setEmail('eko.w@nusantaradistribusi.co.id');
      setPassword('adminPass123');
      showToast('Kredensial Akun Administrator terisi.', 'info');
    } else {
      setEmail('pratiwi.k@nusantaradistribusi.co.id');
      setPassword('execPass123');
      showToast('Kredensial Akun Executive terisi.', 'info');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Silakan masukkan email dan kata sandi.', 'warning');
      return;
    }

    setIsLoading(true);

    // Simulate SCM security verification
    setTimeout(() => {
      setIsLoading(false);
      const isExec = email.includes('pratiwi.k');
      showToast(
        `Login Berhasil! Selamat datang kembali, ${isExec ? 'Pratiwi Kusuma (SCM Director)' : 'Eko Wahyudi (Administrator)'}.`,
        'success'
      );
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <Card className="shadow-fiori-depth bg-white rounded border border-brand-border">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 text-brand-classic font-bold tracking-wider text-xl">
            <TrendingUp className="w-6 h-6 text-brand-classic" />
            <span>NexaSCM Enterprise</span>
          </div>
          <span className="text-[10px] bg-brand-light text-brand-classic font-semibold px-2 py-0.5 rounded mt-1.5 uppercase tracking-wide">
            PT Nusantara Distribusi Logistik
          </span>
          <h2 className="text-xl font-bold text-enterprise-neutralPrimary mt-4">
            Welcome Back
          </h2>
          <p className="text-xs text-enterprise-neutralSecondary mt-1 px-4 leading-relaxed">
            Sign in to access the Supply Chain Performance Monitoring System.
          </p>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 w-4 h-4 text-enterprise-neutralSecondary" />
              <input
                type="email"
                required
                className="w-full text-sm pl-10 pr-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic transition-colors"
                placeholder="email@company.co.id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative flex items-center">
              <Key className="absolute left-3 w-4 h-4 text-enterprise-neutralSecondary" />
              <input
                type="password"
                required
                className="w-full text-sm pl-10 pr-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic transition-colors"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Checkbox and Forgot Password */}
        <div className="flex items-center justify-between text-xs select-none">
          <label className="flex items-center gap-2 text-enterprise-neutralSecondary cursor-pointer hover:text-enterprise-neutralPrimary transition-colors">
            <input
              type="checkbox"
              className="rounded border-brand-border text-brand-classic focus:ring-brand-classic"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember Me</span>
          </label>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              showToast('Fitur reset kata sandi dinonaktifkan sementara. Silakan hubungi IT administrator.', 'info');
            }}
            className="text-brand-classic hover:text-brand-hover font-semibold transition-colors"
          >
            Forgot Password?
          </a>
        </div>

        {/* Sign In Button */}
        <Button
          type="submit"
          className="w-full justify-center text-sm font-semibold"
          isLoading={isLoading}
        >
          Sign In
        </Button>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-brand-border" />
          </div>
          <span className="relative px-3 bg-white text-[10px] font-semibold text-enterprise-neutralTertiary uppercase tracking-widest">
            Demo Accounts
          </span>
        </div>

        {/* Demo Accounts Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => handleDemoFill('Administrator')}
            leftIcon={<ShieldAlert className="w-3.5 h-3.5" />}
            className="text-xs"
          >
            Administrator
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => handleDemoFill('Executive')}
            leftIcon={<Award className="w-3.5 h-3.5" />}
            className="text-xs"
          >
            Executive
          </Button>
        </div>

        {/* Footer Contact Link */}
        <div className="text-center pt-2 text-xs text-enterprise-neutralTertiary">
          <span>Need help? </span>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              showToast('Layanan IT Desk PT NDL: support@nusantaradistribusi.co.id', 'info', 6000);
            }}
            className="text-brand-classic hover:underline font-semibold"
          >
            Contact Administrator
          </a>
        </div>
      </form>
    </Card>
  );
};
export default Login;
