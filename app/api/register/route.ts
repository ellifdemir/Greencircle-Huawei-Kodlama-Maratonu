import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'accounts.txt');

type Account = {
  name: string;
  surname: string;
  email: string;
  password: string; // plain for demo only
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

async function appendAccount(acc: Account) {
  const line = JSON.stringify(acc) + '\n';
  await fs.appendFile(DB_PATH, line, 'utf-8');
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, surname, email, password, verifyPassword } = body ?? {};

  if (!name || !surname || !email || !password || !verifyPassword) {
    return NextResponse.json({ error: 'Eksik alanlar' }, { status: 400 });
  }
  if (password !== verifyPassword) {
    return NextResponse.json({ error: 'Şifreler eşleşmiyor' }, { status: 400 });
  }

  const accounts = await readAccounts();
  const exists = accounts.some((a) => a.email.toLowerCase() === String(email).toLowerCase());
  if (exists) {
    return NextResponse.json({ error: 'Bu e-posta zaten kayıtlı' }, { status: 409 });
  }

  const account: Account = { name, surname, email, password };
  await appendAccount(account);

  return NextResponse.json({ ok: true });
}
