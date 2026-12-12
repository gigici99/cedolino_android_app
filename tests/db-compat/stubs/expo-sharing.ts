export const shared: string[] = [];
export async function isAvailableAsync() { return true; }
export async function shareAsync(uri: string) { shared.push(uri); (globalThis as any).__lastShared = uri; }
