import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      nombre,
      experiencia,
      email,
      password,
    } = body;

    // Crear paseador

    const nuevoPaseador = await pool.query(
      `
      INSERT INTO paseadores
      (
        nombre,
        estrellas,
        experiencia,
        comentarios
      )
      VALUES
      (
        $1,
        0,
        $2,
        'Sin comentarios'
      )
      RETURNING id
      `,
      [nombre, experiencia]
    );

    const paseadorId =
      nuevoPaseador.rows[0].id;

    // Crear usuario de paseador

    await pool.query(
      `
      INSERT INTO usuarios_paseadores
      (
        paseador_id,
        email,
        password
      )
      VALUES
      (
        $1,
        $2,
        $3
      )
      `,
      [
        paseadorId,
        email,
        password,
      ]
    );

    return NextResponse.json({
      mensaje:
        "Paseador registrado correctamente",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Error al registrar paseador",
      },
      {
        status: 500,
      }
    );
  }
}