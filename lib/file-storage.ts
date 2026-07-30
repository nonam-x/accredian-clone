import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';
import { CreateLeadInput, Lead } from '@/types/lead';

const DATA_DIR = path.join(process.cwd(), 'data');
const LEADS_FILE_PATH = path.join(DATA_DIR, 'leads.json');

/**
 * Ensures that the data directory and leads.json file exist.
 */
async function ensureStorageExists(): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(LEADS_FILE_PATH);
    } catch {
      await fs.writeFile(LEADS_FILE_PATH, JSON.stringify([], null, 2), 'utf-8');
    }
  } catch (error) {
    console.error('Error initializing file storage:', error);
    throw new Error('Failed to initialize file storage.');
  }
}

/**
 * Reads all stored leads from the JSON file.
 */
export async function getLeads(): Promise<Lead[]> {
  await ensureStorageExists();
  try {
    const fileData = await fs.readFile(LEADS_FILE_PATH, 'utf-8');
    return JSON.parse(fileData) as Lead[];
  } catch (error) {
    console.error('Error reading leads file:', error);
    return [];
  }
}

/**
 * Appends a new lead to the JSON file with an automatically generated id and createdAt timestamp.
 */
export async function saveLead(input: CreateLeadInput): Promise<Lead> {
  const leads = await getLeads();

  const newLead: Lead = {
    id: crypto.randomUUID(),
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    company: input.company?.trim() || undefined,
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };

  leads.push(newLead);

  await fs.writeFile(LEADS_FILE_PATH, JSON.stringify(leads, null, 2), 'utf-8');
  return newLead;
}
