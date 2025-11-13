import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, project } = await request.json();

    // Validación básica
    if (!name || !email || !project) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      );
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      );
    }

    // Aquí podrías:
    // 1. Guardar en una base de datos
    // 2. Enviar un email usando un servicio como SendGrid, Resend, etc.
    // 3. Enviar a un webhook de Slack, Discord, etc.
    // 4. Integrar con un CRM como HubSpot, etc.
    
    // Por ahora, solo simulamos el procesamiento
    console.log('Nuevo contacto:', { name, email, project, timestamp: new Date().toISOString() });

    // Simulación de envío de email (reemplazar con servicio real)
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json(
      { 
        success: true, 
        message: 'Mensaje enviado con éxito' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error en el endpoint de contacto:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}