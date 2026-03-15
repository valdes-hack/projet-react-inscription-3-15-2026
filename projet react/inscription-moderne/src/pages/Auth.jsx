import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';
import {
  User, Mail, Lock, Eye, EyeOff,
  ArrowRight, Loader2, ShieldCheck
} from 'lucide-react';

// ─── Validation Zod ───────────────────────────────────────────────
const authSchema = z.object({
  fullName: z.string().min(2, "Nom trop court").optional(),
  identifier: z.string().min(3, "Au moins 3 caractères"),
  password: z.string().min(8, "Au moins 8 caractères"),
  confirmPassword: z.string().optional(),
}).refine((data) => {
  if (data.confirmPassword && data.password !== data.confirmPassword) return false;
  return true;
}, { message: "Les mots de passe ne correspondent pas", path: ["confirmPassword"] });

// ─── Composant Champ réutilisable ─────────────────────────────────
const Field = ({ icon: Icon, error, children }) => (
  <div style={{ marginBottom: 4 }}>
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <Icon size={16} style={{
        position: 'absolute', left: 16,
        color: 'rgba(255,255,255,0.45)', pointerEvents: 'none', zIndex: 1
      }} />
      {children}
    </div>
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          style={{ color: '#ff6b6b', fontSize: 11, marginTop: 5, marginLeft: 4, marginBottom: 0 }}
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

const inputStyle = {
  width: '100%',
  paddingLeft: 44,
  paddingRight: 16,
  paddingTop: 14,
  paddingBottom: 14,
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.10)',
  borderRadius: 14,
  color: '#fff',
  fontSize: 15,
  outline: 'none',
  boxSizing: 'border-box',
  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
};

// ─── Composant Principal ──────────────────────────────────────────
const LoginRegister = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cardRef, setCardRef] = useState(null);

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
    resolver: zodResolver(authSchema),
    mode: "onChange"
  });

  const passwordValue = watch("password", "");
  const identifierValue = watch("identifier", "");
  const isEmail = identifierValue?.includes('@');

  const strengthColors = ['#ff453a', '#ff9f0a', '#30d158', '#30d158'];
  const strengthLabels = ['Faible', 'Moyen', 'Fort', 'Excellent'];
  const getStrength = () => {
    if (!passwordValue) return 0;
    let s = 0;
    if (passwordValue.length >= 8) s++;
    if (/[A-Z]/.test(passwordValue)) s++;
    if (/[0-9]/.test(passwordValue)) s++;
    if (/[^A-Za-z0-9]/.test(passwordValue)) s++;
    return s;
  };
  const strength = getStrength();

  // ─── Logique de Soumission vers PHP ───
  const onSubmit = async (data) => {
    setIsLoading(true);
    const url = isLogin 
      ? 'http://localhost/api_auth/login.php' 
      : 'http://localhost/api_auth/register.php';

    try {
      const response = await axios.post(url, data);

      if (response.data.success) {
        setSuccess(true);
        // On attend 2.5 secondes pour l'effet visuel avant d'agir
        setTimeout(() => {
          setSuccess(false);
          if (!isLogin) {
            setIsLogin(true); // Bascule sur connexion après inscription
            reset();
          } else {
            alert("Connexion réussie ! Bienvenue " + response.data.user.identifier);
          }
        }, 2500);
      } else {
        alert(response.data.message); // Message d'erreur du PHP (ex: identifiant déjà pris)
      }
    } catch (error) {
      alert("Erreur critique : Vérifiez que XAMPP est lancé et que le dossier 'api_auth' existe dans htdocs.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleMouseMove = (e) => {
    if (!cardRef) return;
    const rect = cardRef.getBoundingClientRect();
    setMousePos({ 
      x: (e.clientX - rect.left) / rect.width - 0.5, 
      y: (e.clientY - rect.top) / rect.height - 0.5 
    });
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    reset();
    setSuccess(false);
  };

  return (
    <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 16, background: '#060612', position: 'relative', overflow: 'hidden',
    }}>
      {/* Orbes de fond */}
      <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }} transition={{ duration: 8, repeat: Infinity }}
        style={{ position: 'absolute', width: 700, height: 700, top: -250, left: -250, background: 'radial-gradient(circle, rgba(94,92,230,0.3) 0%, transparent 65%)', filter: 'blur(50px)' }} />
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        style={{ position: 'absolute', width: 600, height: 600, bottom: -200, right: -200, background: 'radial-gradient(circle, rgba(48,209,88,0.2) 0%, transparent 65%)', filter: 'blur(50px)' }} />

      {/* Carte Glassmorphism avec effet Tilt et Emerald Success */}
      <motion.div
        ref={setCardRef}
        layout
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
        animate={{
          rotateY: mousePos.x * 10, rotateX: -mousePos.y * 10,
          borderColor: success ? "rgba(48, 209, 88, 0.5)" : "rgba(255,255,255,0.12)",
          boxShadow: success 
            ? "0 40px 100px rgba(0,0,0,0.7), 0 0 40px rgba(48, 209, 88, 0.3)" 
            : "0 40px 80px rgba(0,0,0,0.6)"
        }}
        style={{
          width: '100%', maxWidth: 420, borderRadius: 28, padding: '44px 38px',
          background: success ? 'rgba(10, 35, 20, 0.7)' : 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(60px)', WebkitBackdropFilter: 'blur(60px)',
          border: '1px solid', position: 'relative', transformStyle: 'preserve-3d', transition: 'background 0.5s ease'
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div key={isLogin ? 'l' : 'r'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 62, height: 62, background: 'rgba(255,255,255,0.08)', borderRadius: 20, marginBottom: 20, color: success ? '#30d158' : '#fff' }}>
              {isLogin ? <Lock size={26} /> : <User size={26} />}
            </div>
            <h1 style={{ fontSize: 30, fontWeight: 700, color: '#fff', margin: 0 }}>{isLogin ? "Bon retour" : "Créer un compte"}</h1>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginTop: 6 }}>{isLogin ? "Connectez-vous pour continuer" : "Rejoignez notre aventure"}</p>
          </motion.div>
        </AnimatePresence>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {!isLogin && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} style={{overflow:'hidden'}}>
              <Field icon={User} error={errors.fullName?.message}>
                <input {...register("fullName")} placeholder="Nom complet" style={inputStyle} />
              </Field>
            </motion.div>
          )}

          <Field icon={isEmail ? Mail : User} error={errors.identifier?.message}>
            <input {...register("identifier")} placeholder="Email ou nom d'utilisateur" style={inputStyle} />
          </Field>

          <Field icon={Lock} error={errors.password?.message}>
            <input {...register("password")} type={showPassword ? "text" : "password"} placeholder="Mot de passe" style={{ ...inputStyle, paddingRight: 48 }} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 14, background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', cursor: 'pointer' }}>
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </Field>

          {!isLogin && passwordValue && (
            <div style={{ padding: '0 4px', marginTop: -4 }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: 5 }}>
                {[1, 2, 3, 4].map(i => (
                  <motion.div key={i} animate={{ background: i <= strength ? strengthColors[strength - 1] : 'rgba(255,255,255,0.1)' }} style={{ flex: 1, height: 3, borderRadius: 2 }} />
                ))}
              </div>
              <p style={{ fontSize: 11, color: strength > 0 ? strengthColors[strength - 1] : 'rgba(255,255,255,0.3)' }}>{strengthLabels[strength - 1]}</p>
            </div>
          )}

          {!isLogin && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} style={{overflow:'hidden'}}>
              <Field icon={ShieldCheck} error={errors.confirmPassword?.message}>
                <input {...register("confirmPassword")} type="password" placeholder="Confirmer" style={inputStyle} />
              </Field>
            </motion.div>
          )}

          <motion.button
            type="submit" disabled={isLoading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
            style={{
              width: '100%', padding: '16px', marginTop: 10, borderRadius: 14, border: 'none', fontSize: 15, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              background: success ? 'linear-gradient(135deg, rgba(48,209,88,0.9), rgba(30,160,70,0.9))' : 'linear-gradient(135deg, #fff, #e0e0e0)',
              color: success ? '#fff' : '#000', transition: 'all 0.5s ease',
              boxShadow: success ? '0 10px 30px rgba(48, 209, 88, 0.4)' : '0 10px 30px rgba(0,0,0,0.3)'
            }}
          >
            {isLoading ? <Loader2 size={20} className="spin" /> : (success ? "Succès ✓" : (isLogin ? "Se connecter" : "S'inscrire"))}
            {!isLoading && !success && <ArrowRight size={18} />}
          </motion.button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
          {isLogin ? "Nouveau ?" : "Déjà membre ?"}{' '}
          <button onClick={toggleMode} style={{ background: 'none', border: 'none', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>{isLogin ? "Créer un compte" : "Se connecter"}</button>
        </p>

        <style>{`
          .spin { animation: spin 1s linear infinite; }
          @keyframes spin { to { transform: rotate(360deg); } }
          input::placeholder { color: rgba(255,255,255,0.25); }
        `}</style>
      </motion.div>
    </div>
  );
};

export default LoginRegister;