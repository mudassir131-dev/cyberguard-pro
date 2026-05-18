// Client-side password analyzer

const COMMON_PASSWORDS = [
  "password", "123456", "123456789", "12345", "12345678", "qwerty", "password123", "111111", "1234567", "dragon"
];

const KEYBOARD_WALKS = ["qwerty", "asdfgh", "zxcvbn", "123456", "qazwsx", "1q2w3e"];

export function calculateEntropy(password: string): number {
  if (!password) return 0;
  
  let poolSize = 0;
  if (/[a-z]/.test(password)) poolSize += 26;
  if (/[A-Z]/.test(password)) poolSize += 26;
  if (/[0-9]/.test(password)) poolSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) poolSize += 32;

  if (poolSize === 0) return 0;
  
  const entropy = password.length * Math.log2(poolSize);
  return Math.round(entropy);
}

export function getStrength(entropy: number): "very-weak" | "weak" | "fair" | "strong" | "very-strong" {
  if (entropy < 28) return "very-weak";
  if (entropy < 36) return "weak";
  if (entropy < 60) return "fair";
  if (entropy < 128) return "strong";
  return "very-strong";
}

export function estimateCrackTime(entropy: number): string {
  // Rough estimation assuming 100 billion guesses per second
  const guessesPerSecond = 100e9;
  const totalGuesses = Math.pow(2, entropy);
  const seconds = totalGuesses / guessesPerSecond;

  if (seconds < 1) return "Instantly";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 3153600000) return `${Math.round(seconds / 31536000)} years`;
  
  return "Centuries";
}

export function checkCharacterTypes(password: string) {
  return {
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^a-zA-Z0-9]/.test(password),
  };
}

export function detectPatterns(password: string): string[] {
  const warnings: string[] = [];
  const lowerPass = password.toLowerCase();

  // Dictionary check
  if (COMMON_PASSWORDS.some(p => lowerPass.includes(p))) {
    warnings.push("Contains common dictionary word or sequence");
  }

  // Keyboard walks
  if (KEYBOARD_WALKS.some(p => lowerPass.includes(p))) {
    warnings.push("Contains simple keyboard walk pattern");
  }

  // Years
  if (/(19|20)\d{2}/.test(password)) {
    warnings.push("Contains a year pattern");
  }

  // Repeats
  if (/(.)\1{2,}/.test(password)) {
    warnings.push("Contains repeated characters");
  }

  return warnings;
}

export function generatePassword(length: number = 16): string {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
  let retVal = "";
  for (let i = 0, n = charset.length; i < length; ++i) {
    retVal += charset.charAt(Math.floor(Math.random() * n));
  }
  return retVal;
}
