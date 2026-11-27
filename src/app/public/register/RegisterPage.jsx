import { useNavigate } from 'react-router-dom';
export default function RegisterPage() {
	const navigate = useNavigate();

	return (
		<div className="flex items-center justify-center min-h-screen bg-white">

			<div className="flex flex-col">

				<h1 className="text-title-lg ">Crear cuenta</h1>

				<form className="flex flex-col w-[75vh] gap-la">
					<div className="flex flex-col gap-sm">
						<label htmlFor="name">Nombre completo</label>
						<input
							id="name"
							type="text"
							className="input"
							placeholder="Nombre completo"
						/>
					</div>

					<div className="flex flex-col gap-sm">
						<label htmlFor="email">Correo</label>
						<input
							id="email"
							type="email"
							className="input"
							placeholder="Correo electrónico"
						/>
					</div>

					<div className="flex flex-col gap-sm">
						<label htmlFor="address">Dirección</label>
						<input
							id="address"
							type="text"
							className="input"
							placeholder="Dirección"
						/>
					</div>

					<div className="flex flex-col gap-sm">
						<label htmlFor="phone">Celular</label>
						<input
							id="phone"
							type="tel"
							className="input"
							placeholder="Celular"
						/>
					</div>

					<div className="flex flex-col gap-sm">
						<label htmlFor="gender">Genero</label>
						<select
							id="gender"
							className="input"
						>
							<option value="">Seleccionar</option>
							<option value="M">Masculino</option>
							<option value="F">Femenino</option>
						</select>
					</div>
					
					<div className="flex flex-col gap-sm">
						<label htmlFor="age">Edad</label>
						<input
							id="age"
							type="number"
							className="input"
							placeholder="Edad"
						/>
					</div>

					<div className="flex flex-col gap-sm">
						<label htmlFor="password">Contraseña</label>
						<input
							id="password"
							type="password"
							className="input"
							placeholder="Contraseña"
						/>
					</div>

					{/* Botón crear cuenta */}
					<div className="mt-xl">
						<button 
							type="submit"
							className="btn btn-primary w-full"
						>
							Crear cuenta
						</button>
					</div>

					{/* Botón iniciar sesión */}
					<div className="flex flex-col items-center gap-sm mt-xl text-center">
						<button 
							type="button"
							className="link"
							onClick={() => navigate("/login")}
						>
							Iniciar sesión
						</button>
					</div>
					
				</form>
			</div>
		</div>
	)
}