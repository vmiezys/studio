export const isPrime = (num: number): boolean => {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i = i + 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
};

export const getDifficultyRange = (level: 'lengvas' | 'vidutinis' | 'sunkus') => {
  switch (level) {
    case 'lengvas': return { min: 4, max: 50 };
    case 'vidutinis': return { min: 50, max: 200 };
    case 'sunkus': return { min: 200, max: 1000 };
    default: return { min: 4, max: 50 };
  }
};

export const generateNumber = (min: number, max: number): number => {
  // We want non-prime numbers mostly, but primes are okay too for challenge
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const evaluateFactorization = (input: string, target: number): { valid: boolean; error?: string } => {
  try {
    // Basic sanitization: only digits, *, ^, spaces
    if (!/^[0-9*^ ]+$/.test(input)) {
      return { valid: false, error: 'Netinkami simboliai' };
    }

    // Replace ^ with ** for JS evaluation
    const jsExpression = input.replace(/\^/g, '**');
    
    // Evaluate result
    // Note: In a production app, use a proper math parser like mathjs. 
    // Here we use a safe regex-based evaluation for basic operations.
    const result = eval(jsExpression);

    if (result !== target) {
      return { valid: false, error: `Rezultatas ${result}, o ne ${target}` };
    }

    // Check if all bases are primes
    // Matches numbers that are NOT followed by ^ (so they are bases or standalones)
    // Actually simpler: split by * and check bases
    const parts = input.split('*').map(p => p.trim());
    for (const part of parts) {
      const base = parseInt(part.split('^')[0]);
      if (isNaN(base) || !isPrime(base)) {
        return { valid: false, error: `${base} nėra pirminis skaičius` };
      }
    }

    return { valid: true };
  } catch (e) {
    return { valid: false, error: 'Klaidinga išraiška' };
  }
};