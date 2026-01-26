import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

interface User {
  id: number;
  email: string;
  name: string;
  password: string;
  created_at: string;
  updated_at: string;
}

// Hasher le mot de passe
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

// Vérifier le mot de passe
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

// Créer un token JWT
export function createToken(user: { id: number; email: string; name: string }): string {
  return jwt.sign(
    { userId: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Vérifier un token JWT
export function verifyToken(token: string): { userId: number; email: string; name: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: number; email: string; name: string };
  } catch {
    return null;
  }
}

// Trouver un utilisateur par email
export function findUserByEmail(email: string): User | null {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email) as User | null;
}

// Créer un nouvel utilisateur
export async function createUser(email: string, password: string, name: string): Promise<User> {
  const hashedPassword = await hashPassword(password);
  
  const stmt = db.prepare(`
    INSERT INTO users (email, password, name)
    VALUES (?, ?, ?)
  `);
  
  const result = stmt.run(email, hashedPassword, name);
  
  return {
    id: result.lastInsertRowid as number,
    email,
    name,
    password: hashedPassword,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
}

// Mettre à jour le timestamp de l'utilisateur
export function updateUserTimestamp(userId: number): void {
  const stmt = db.prepare(`
    UPDATE users 
    SET updated_at = CURRENT_TIMESTAMP 
    WHERE id = ?
  `);
  stmt.run(userId);
}