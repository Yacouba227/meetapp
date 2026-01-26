import { NextResponse } from 'next/server';
import { findUserByEmail, verifyPassword, createToken, updateUserTimestamp } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Trouver l'utilisateur
    const user = findUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Vérifier le mot de passe
    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Créer le token JWT
    const token = createToken({
      id: user.id,
      email: user.email,
      name: user.name
    });

    // Mettre à jour le timestamp
    updateUserTimestamp(user.id);

    // Retourner l'utilisateur sans le mot de passe
    const { password: _, ...userWithoutPassword } = user;

    // Créer la réponse avec le cookie
    const response = NextResponse.json({
      message: 'Login successful',
      user: userWithoutPassword
    });

    // Définir le cookie avec le token
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60, // 7 jours
      path: '/',
      sameSite: 'strict'
    });

    return response;

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}