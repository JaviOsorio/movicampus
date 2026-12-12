import { useNavigate } from 'react-router-dom'

/**
 * Creación de cuenta.
 *
 * Los campos se declaran como datos y no como marcado repetido: siete bloques
 * idénticos copiados a mano son siete sitios donde corregir un ajuste de
 * estilo. Añadir un campo nuevo es agregar un objeto a este arreglo.
 */
const fields = [
  { id: 'name', label: 'Nombre completo', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Correo electrónico', type: 'email', autoComplete: 'email' },
  { id: 'address', label: 'Dirección', type: 'text', autoComplete: 'street-address' },
  { id: 'phone', label: 'Celular', type: 'tel', autoComplete: 'tel' },
  {
    id: 'gender',
    label: 'Género',
    type: 'select',
    options: [
      { value: '', label: 'Seleccionar' },
      { value: 'F', label: 'Femenino' },
      { value: 'M', label: 'Masculino' },
      { value: 'O', label: 'Otro' },
      { value: 'N', label: 'Prefiero no decirlo' },
    ],
  },
  { id: 'age', label: 'Edad', type: 'number', min: 15, max: 100 },
  {
    id: 'password',
    label: 'Contraseña',
    type: 'password',
    autoComplete: 'new-password',
    placeholder: 'Mínimo 8 caracteres',
    minLength: 8,
  },
]

export default function RegisterPage() {
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/dashboard')
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-surface-900 px-4 py-10">
      <div className="w-full max-w-md">
        <h1 className="text-center text-title-l text-brand-400">
          Crea una cuenta
        </h1>

        <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div key={field.id} className="flex flex-col gap-2">
              <label htmlFor={field.id} className="field-label">
                {field.label}
              </label>

              {field.type === 'select' ? (
                <select id={field.id} className="input" defaultValue="" required>
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.id}
                  type={field.type}
                  className="input"
                  placeholder={field.placeholder ?? field.label}
                  autoComplete={field.autoComplete}
                  min={field.min}
                  max={field.max}
                  minLength={field.minLength}
                  required
                />
              )}
            </div>
          ))}

          <button type="submit" className="btn btn-primary mt-4 w-full">
            Crear cuenta
          </button>
        </form>

        <p className="mt-6 text-center text-body-m text-content-muted">
          ¿Ya tienes una cuenta?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="font-semibold text-brand-400 hover:text-brand-500"
          >
            Iniciar sesión
          </button>
        </p>
      </div>
    </main>
  )
}
