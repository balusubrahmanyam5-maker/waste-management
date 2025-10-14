import { config } from 'dotenv';
config();

import '@/ai/flows/waste-type-prediction.ts';
import '@/ai/flows/waste-classification-from-image.ts';
import '@/ai/flows/waste-volume-prediction.ts';