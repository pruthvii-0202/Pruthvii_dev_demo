import { z } from 'zod';

export const tagLeadRequestSchema = z.object({
    tag: z.enum(['Hot', 'Warm', 'Cold']).nonempty('Please select a tag.')
});