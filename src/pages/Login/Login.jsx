import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.css';
import { LogIn, Sparkles, AlertCircle, Info } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Determine where to redirect after successful login
  const from = location.state?.from?.pathname || '/admin';

  const validate = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Email address is invalid';
    }
    
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await login(email, password);
      // Success, route onward
      navigate(from, { replace: true });
    } catch (err) {
      setAuthError(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.orb}></div>
      
      <div className={`${styles.card} glass-panel fade-in`}>
        <div className={styles.header}>
          <h1 className={`${styles.title} text-gradient`}>Welcome Back</h1>
          <p className={styles.subtitle}>Sign in to access your administrative dashboard.</p>
        </div>

        {authError && (
          <div className={styles.alert}>
            <AlertCircle size={16} />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {/* Email */}
          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              className={styles.input}
              placeholder="admin@portfolio.com"
              disabled={isSubmitting}
            />
            {errors.email && <span className={styles.errorText}>{errors.email}</span>}
          </div>

          {/* Password */}
          <div className={styles.formGroup}>
            <label htmlFor="password" className={styles.label}>Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: '' });
              }}
              className={styles.input}
              placeholder="••••••••"
              disabled={isSubmitting}
            />
            {errors.password && <span className={styles.errorText}>{errors.password}</span>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary styles submitBtn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="pulse">Verifying credentials...</span>
            ) : (
              <>
                <LogIn size={16} />
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Interactive Info Note showing credentials */}
        <div className={styles.infoBox}>
          <div className={styles.infoTitle}>
            <Info size={14} />
            <span>Quick Login Credentials</span>
          </div>
          <div>Use these details to access the protected Admin panel:</div>
          <div style={{ marginTop: '0.25rem' }}>
            Email: <span className={styles.infoLine}>admin@portfolio.com</span>
          </div>
          <div>
            Password: <span className={styles.infoLine}>adminpassword</span>
          </div>
        </div>

        <div className={styles.footer}>
          Don't have an admin key?{' '}
          <Link to="/register" className={styles.link}>
            Provision Key
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
