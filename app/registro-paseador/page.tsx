"use client";

import { useState } from "react";

export default function RegistroPaseador() {
  const [nombre, setNombre] = useState("");
  const [experiencia, setExperiencia] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] =
    useState("");

 const registrarPaseador = async () => {
  if (
    !nombre ||
    !experiencia ||
    !email ||
    !password
  ) {
    alert("Completa todos los campos");
    return;
  }

  if (password !== confirmarPassword) {
    alert("Las contraseñas no coinciden");
    return;
  }

  try {
    const respuesta = await fetch(
      "/api/registro-paseador",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          nombre,
          experiencia,
          email,
          password,
        }),
      }
    );

    if (!respuesta.ok) {
      alert(
        "Error al registrar paseador"
      );
      return;
    }

    alert(
      "Paseador registrado correctamente"
    );

    setNombre("");
    setExperiencia("");
    setEmail("");
    setPassword("");
    setConfirmarPassword("");

  } catch (error) {
    console.error(error);

    alert("Error de conexión");
  }

  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg w-[500px]">

        <h1 className="text-3xl font-bold text-center mb-8">
          Registro de Paseador
        </h1>

        <div className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Nombre Completo"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Experiencia"
            value={experiencia}
            onChange={(e) =>
              setExperiencia(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <input
            type="email"
            placeholder="Correo Electrónico"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <input
            type="password"
            placeholder="Confirmar Contraseña"
            value={confirmarPassword}
            onChange={(e) =>
              setConfirmarPassword(
                e.target.value
              )
            }
            className="border p-3 rounded-lg"
          />

          <button
            onClick={registrarPaseador}
            className="bg-purple-600 text-white p-3 rounded-lg font-bold"
          >
            Registrarse como Paseador
          </button>

        </div>

        <a
          href="/"
          className="block text-center mt-6 text-blue-600 font-bold"
        >
          Volver al Inicio
        </a>

      </div>
    </main>
  );
}