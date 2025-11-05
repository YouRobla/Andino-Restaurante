
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import { Calendar, Clock, Users, Mail, Phone } from 'lucide-react';
import { useReservations } from '../hooks/useReservations';

const ReservePage = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { addReservation } = useReservations();

  const onSubmit = (data) => {
    addReservation(data);
    Swal.fire({
      icon: 'success',
      title: '¡Reserva Confirmada!',
      text: 'Tu mesa ha sido reservada con éxito. Te hemos enviado un correo de confirmación.',
      confirmButtonColor: '#10B981',
    });
    reset();
  };

  return (
    <div className="bg-amber-50 py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-emerald-900 tracking-tight">Reserva tu Mesa</h1>
          <p className="mt-4 text-lg text-emerald-800">
            Asegura tu lugar para una experiencia inolvidable.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border border-emerald-100">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            <div className="grid md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-emerald-800 mb-1">Nombre Completo</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Users className="h-5 w-5 text-gray-400" />
                  </span>
                  <input
                    type="text"
                    {...register('name', { required: 'El nombre es obligatorio' })}
                    className="w-full pl-10 p-2.5 border rounded-md bg-gray-50 border-gray-300 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm font-medium text-emerald-800 mb-1">Número de Personas</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Users className="h-5 w-5 text-gray-400" />
                  </span>
                  <input
                    type="number"
                    {...register('guests', { required: 'El número de personas es obligatorio', min: 1 })}
                    className="w-full pl-10 p-2.5 border rounded-md bg-gray-50 border-gray-300 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-emerald-800 mb-1">Fecha</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </span>
                  <input
                    type="date"
                    {...register('date', { required: 'La fecha es obligatoria' })}
                    className="w-full pl-10 p-2.5 border rounded-md bg-gray-50 border-gray-300 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-emerald-800 mb-1">Hora</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Clock className="h-5 w-5 text-gray-400" />
                  </span>
                  <input
                    type="time"
                    {...register('time', { required: 'La hora es obligatoria' })}
                    className="w-full pl-10 p-2.5 border rounded-md bg-gray-50 border-gray-300 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-emerald-800 mb-1">Correo Electrónico</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </span>
                  <input
                    type="email"
                    {...register('email', { required: 'El correo es obligatorio' })}
                    className="w-full pl-10 p-2.5 border rounded-md bg-gray-50 border-gray-300 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-emerald-800 mb-1">Teléfono</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </span>
                  <input
                    type="tel"
                    {...register('phone')}
                    className="w-full pl-10 p-2.5 border rounded-md bg-gray-50 border-gray-300 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-800 text-white font-semibold py-3 rounded-md hover:bg-emerald-700 transition-colors"
            >
              Confirmar Reserva
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReservePage;
