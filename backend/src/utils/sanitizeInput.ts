export const sanitizeInput = (input: string) => {
  return input.trim().replace(/[^\w-_.]/g, '');
};