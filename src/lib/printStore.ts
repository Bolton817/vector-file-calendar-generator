import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import os from 'os';
import path from 'path';
import { CalendarConfig, calendarConfigSchema } from '@/types/calendar';

const FILE_PREFIX = 'vdc-print-';
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_AGE_MS = 5 * 60 * 1000;

function getJobFilePath(token: string): string {
  return path.join(os.tmpdir(), `${FILE_PREFIX}${token}.json`);
}

async function cleanupStaleJobs(): Promise<void> {
  try {
    const tmpDir = os.tmpdir();
    const entries = await fs.readdir(tmpDir);
    const now = Date.now();
    await Promise.all(
      entries
        .filter((name) => name.startsWith(FILE_PREFIX) && name.endsWith('.json'))
        .map(async (name) => {
          try {
            const fullPath = path.join(tmpDir, name);
            const stat = await fs.stat(fullPath);
            if (now - stat.mtimeMs > MAX_AGE_MS) {
              await fs.unlink(fullPath);
            }
          } catch {
            // ignore races
          }
        })
    );
  } catch {
    // ignore cleanup failures
  }
}

export async function savePrintJob(config: CalendarConfig): Promise<string> {
  const token = randomUUID();
  const filePath = getJobFilePath(token);
  await fs.writeFile(filePath, JSON.stringify(config), 'utf8');
  void cleanupStaleJobs();
  return token;
}

export async function readPrintJob(token: string): Promise<CalendarConfig | null> {
  if (!UUID_REGEX.test(token)) {
    return null;
  }
  try {
    const raw = await fs.readFile(getJobFilePath(token), 'utf8');
    const parsed = JSON.parse(raw);
    return calendarConfigSchema.parse(parsed);
  } catch {
    return null;
  }
}

export async function deletePrintJob(token: string): Promise<void> {
  if (!UUID_REGEX.test(token)) {
    return;
  }
  try {
    await fs.unlink(getJobFilePath(token));
  } catch {
    // ignore ENOENT
  }
}
