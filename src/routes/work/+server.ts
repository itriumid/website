// /work was a page of client work. That work now sits beside the price list on /services, and each
// client keeps its own page under /work. Old links land on the work column there.

import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => redirect(308, '/services#built');
