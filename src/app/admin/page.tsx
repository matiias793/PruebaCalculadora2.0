'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye, EyeOff, Shield, User, Lock } from 'lucide-react';
import NavigationButtons from '@/components/shared/NavigationButtons';
import ModernButton from '@/components/shared/ModernButton';

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Debug: mostrar las credenciales ingresadas
      console.log('Intentando login con:', {
        username: credentials.username,
        password: credentials.password
      });
      
      // Primero intentar con credenciales hardcodeadas (para desarrollo)
      if (credentials.username === 'admin' && credentials.password === 'admin') {
        console.log('Login exitoso como admin (hardcoded)');
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('adminUser', JSON.stringify({
          username: credentials.username,
          rol: 'admin'
        }));
        router.push('/admin/dashboard');
        return;
      } else if (credentials.username === 'superadmin' && credentials.password === 'superadmin123') {
        console.log('Login exitoso como superadmin (hardcoded)');
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('adminUser', JSON.stringify({
          username: credentials.username,
          rol: 'super_admin'
        }));
        router.push('/admin/dashboard');
        return;
      }
      
      // Si no son credenciales hardcodeadas, consultar la base de datos
      console.log('Consultando base de datos para:', credentials.username);
      
      // Importar dinámicamente para evitar problemas de SSR
      const { supabase } = await import('@/lib/supabase');
      
      const { data, error } = await supabase
        .from('administradores')
        .select('*')
        .eq('username', credentials.username)
        .eq('password', credentials.password)
        .eq('activo', true)
        .single();

      if (error) {
        console.log('Error en consulta BD:', error);
        setError('Credenciales incorrectas');
        return;
      }

      if (data) {
        console.log('Login exitoso desde BD:', data);
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('adminUser', JSON.stringify({
          username: data.username,
          rol: data.rol,
          nombre_completo: data.nombre_completo
        }));
        router.push('/admin/dashboard');
      } else {
        console.log('Credenciales incorrectas');
        setError('Credenciales incorrectas');
      }
    } catch (error) {
      console.error('Error en login:', error);
      setError('Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Navegación */}
        <div className="flex justify-center">
          <NavigationButtons />
        </div>

        {/* Header */}
        <div className="text-center fade-in">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-accent-blue/20 rounded-2xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-accent-blue" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            🔐 Panel de Administrador
          </h1>
          
          <p className="text-text-secondary">
            Ingresa tus credenciales para acceder al sistema
          </p>
        </div>

        {/* Formulario */}
        <div className="card-modern p-8">
          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm font-medium text-text-primary">
                Usuario
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={credentials.username}
                  onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                  className="input-modern pl-10"
                  placeholder="Ingresa tu usuario"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-text-primary">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  className="input-modern pl-10 pr-10"
                  placeholder="Ingresa tu contraseña"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-primary transition-colors duration-200"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <ModernButton
              type="submit"
              loading={loading}
              className="w-full"
            >
              Iniciar Sesión
            </ModernButton>
          </form>

          {/* Credenciales de prueba */}
          <div className="mt-8 p-6 bg-accent-blue/5 rounded-xl border border-accent-blue/20">
            <h3 className="text-sm font-semibold text-accent-blue mb-3 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Credenciales de Prueba
            </h3>
            <div className="space-y-2 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent-green rounded-full"></div>
                <span><strong>Admin:</strong> admin / admin</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent-green rounded-full"></div>
                <span><strong>Super Admin:</strong> superadmin / superadmin123</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-accent-green rounded-full"></div>
                <span><strong>Base de Datos:</strong> Administradores registrados</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
