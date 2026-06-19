export function generateRandomEmails(baseName: string = "testcol"): string{
  const timestamp = Date.now();
  return `${baseName}_${timestamp}@ejemplo.com`;
}