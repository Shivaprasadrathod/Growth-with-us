import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from '../Login/Login.module.css';
import { UserPlus, AlertCircle, Info } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!name.trim()) tempErrors.name = 'Full name is required';
    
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
      await register(name, email, password);
      // Success, route onward to admin panel
      navigate('/admin');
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
          <h1 className={`${styles.title} text-gradient`}>Create Account</h1>
          <p className={styles.subtitle}>Register as an admin key holder to control resources.</p>
        </div>

        {authError && (
          <div className={styles.alert}>
            <AlertCircle size={16} />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {/* Name */}
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>Full Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
              className={styles.input}
              placeholder="Alex Mercer"
              disabled={isSubmitting}
            />
            {errors.name && <span className={styles.errorText}>{errors.name}</span>}
          </div>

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
              placeholder="alex@techcorp.com"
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
              <span className="pulse">Provisioning account...</span>
            ) : (
              <>
                <UserPlus size={16} />
                Register Account
              </>
            )}
          </button>
        </form>

        {/* Dynamic Warning Alert */}
        <div className={styles.infoBox} style={{ background: 'rgba(245, 158, 11, 0.04)', border: '1px solid rgba(245, 158, 11, 0.15)', color: '#fef08a' }}>
          <div className={styles.infoTitle} style={{ color: 'var(--warning)' }}>
            <AlertCircle size={14} />
            <span>Admin Authorization Note</span>
          </div>
          <div>New accounts will automatically be granted administrative dashboards if the email contains "admin" or if it is the first registered profile on the system.</div>
        </div>

        <div className={styles.footer}>
          Already have an account?{' '}
          <Link to="/login" className={styles.link}>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
