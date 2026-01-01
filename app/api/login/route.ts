import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'accounts.txt');

type Account = {
  name: string;
  surname: string;
  email: string;
  password: string;
};

async function readAccounts(): Promise<Account[]> {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    const lines = data.split('\n').filter(Boolean);
    return lines.map((l) => JSON.parse(l));
  } catch (e: any) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password } = body ?? {};
  if (!email || !password) {
    return NextResponse.json({ error: 'E-posta ve şifre gerekli' }, { status: 400 });
  }

  const accounts = await readAccounts();
  const user = accounts.find(
    (a) => a.email.toLowerCase() === String(email).toLowerCase() && a.password === password
  );

  if (!user) {
    return NextResponse.json({ error: 'Geçersiz kimlik bilgileri' }, { status: 401 });
  }

  // For demo: return minimal user info
  return NextResponse.json({ ok: true, user: { name: user.name, surname: user.surname, email: user.email } });
}
