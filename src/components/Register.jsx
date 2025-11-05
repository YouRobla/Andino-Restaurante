
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuth } from '../hooks/useAuth';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      Swal.fire({
        icon: 'success',
        title: '¡Registro Exitoso!',
        text: 'Te hemos redirigido a la página principal.',
        timer: 2000,
        showConfirmButton: false
      });
      navigate('/');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error en el Registro',
        text: error.message,
      });
    }
  };

  return (
    <div className="min-h-[92vh] flex items-center justify-center bg-amber-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-emerald-900 backdrop-blur-md p-8 rounded-xl shadow-xl w-full max-w-sm border border-yellow-400"
      >
        <h2 className="text-yellow-300 text-3xl font-light mb-6 text-center tracking-wider">
          Crear Cuenta
        </h2>

        <label className="block text-yellow-200 text-sm mb-1">Nombre Completo</label>
        <input
          type="text"
          {...register('name', { required: 'El nombre es obligatorio' })}
          className="w-full p-2 mb-4 rounded-md bg-emerald-950 text-yellow-100 border border-yellow-400/40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        {errors.name && <p className="text-red-500 text-xs mb-2">{errors.name.message}</p>}

        <label className="block text-yellow-200 text-sm mb-1">Correo electrónico</label>
        <input
          type="email"
          {...register('email', { required: 'El correo es obligatorio' })}
          className="w-full p-2 mb-4 rounded-md bg-emerald-950 text-yellow-100 border border-yellow-400/40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        {errors.email && <p className="text-red-500 text-xs mb-2">{errors.email.message}</p>}

        <label className="block text-yellow-200 text-sm mb-1">Contraseña</label>
        <input
          type="password"
          {...register('password', { required: 'La contraseña es obligatoria' })}
          className="w-full p-2 mb-6 rounded-md bg-emerald-950 text-yellow-100 border border-yellow-400/40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        {errors.password && <p className="text-red-500 text-xs mb-2">{errors.password.message}</p>}

        <button
          type="submit"
          className="w-full bg-yellow-400 text-emerald-950 py-2 rounded-md font-semibold hover:bg-yellow-300 transition"
        >
          Registrarse
        </button>

        <p className="text-yellow-200 text-sm mt-6 text-center">
          ¿Ya tienes una cuenta?{' '}
          <Link
            to="/login"
            className="text-yellow-400 underline hover:text-yellow-300 transition"
          >
            Inicia sesión aquí
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
