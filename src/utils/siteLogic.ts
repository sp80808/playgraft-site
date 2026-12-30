export type PlatformOption = 'PC (Windows)' | 'Steam Deck' | 'Linux';

export interface BetaSignupInput {
  name: string;
  email: string;
  platform: PlatformOption | '';
  pcSpec: string;
}

export interface BetaSignupErrors {
  name?: string;
  email?: string;
  platform?: string;
  pcSpec?: string;
}

export interface BetaValidationResult {
  valid: boolean;
  errors: BetaSignupErrors;
  sanitized?: {
    name: string;
    email: string;
    platform: PlatformOption;
    pcSpec: string;
  };
}

const VALID_PLATFORMS: ReadonlyArray<PlatformOption> = [
  'PC (Windows)',
  'Steam Deck',
  'Linux',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBetaSignup(input: BetaSignupInput): BetaValidationResult {
  const errors: BetaSignupErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const pcSpec = input.pcSpec.trim();

  if (name.length < 2) {
    errors.name = 'Enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Enter an email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address (for example, name@example.com).';
  }

  if (!input.platform || !VALID_PLATFORMS.includes(input.platform)) {
    errors.platform = 'Select a target platform.';
  }

  if (pcSpec.length < 6) {
    errors.pcSpec = 'Include basic hardware details (for example, GPU, CPU, and RAM).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      email,
      platform: input.platform as PlatformOption,
      pcSpec,
    },
  };
}

export type DevlogCategory = 'All' | 'World' | 'Systems' | 'Audio' | 'Casting';

export interface DevlogEntry {
  id: string;
  date: string;
  category: Exclude<DevlogCategory, 'All'>;
  title: string;
  summary: string;
  body: string;
  placeholderLabel: string;
}

export function filterDevlogEntries(
  entries: ReadonlyArray<DevlogEntry>,
  category: DevlogCategory,
): DevlogEntry[] {
  if (category === 'All') {
    return [...entries];
  }
  return entries.filter((entry) => entry.category === category);
}

export interface RadioEligibilityInput {
  existingTrackOnly: boolean;
  nonExclusiveAgreed: boolean;
  creditLinkProvided: boolean;
}

export interface RadioEligibilityResult {
  eligible: boolean;
  missing: string[];
}

export function checkRadioEligibility(
  input: RadioEligibilityInput,
): RadioEligibilityResult {
  const missing: string[] = [];

  if (!input.existingTrackOnly) {
    missing.push('Must be an already-released or existing recording (no bespoke commissions).');
  }
  if (!input.nonExclusiveAgreed) {
    missing.push('Confirm non-exclusive usage permission for the in-game radio.');
  }
  if (!input.creditLinkProvided) {
    missing.push('Include an artist credit name and link for the end credits.');
  }

  return {
    eligible: missing.length === 0,
    missing,
  };
}

export function findBareGraftOccurrences(text: string): string[] {
  const matches: string[] = [];
  const regex = /\bGRAFT\b/g;
  let match: RegExpExecArray | null = regex.exec(text);

  while (match !== null) {
    const after = text.slice(match.index, match.index + 22);
    if (!after.startsWith('GRAFT: West Yorkshire')) {
      matches.push(text.slice(Math.max(0, match.index - 12), match.index + 26));
    }
    match = regex.exec(text);
  }

  return matches;
}

export function getWitnessedHeatSummary(level: 0 | 1 | 2 | 3): {
  label: string;
  witnessContext: string;
  consequence: string;
} {
  switch (level) {
    case 0:
      return {
        label: 'Unremarked',
        witnessContext: 'No one on the street tied your face to anything.',
        consequence: 'Standard bus fares, unlocked back doors, neutral greetings in Bingley and Saltaire.',
      };
    case 1:
      return {
        label: 'Recognised',
        witnessContext: 'A neighbour or shopkeeper clocked you near the incident.',
        consequence: 'Word circulates locally; minor favours cost more or earn guarded replies.',
      };
    case 2:
      return {
        label: 'Flagged',
        witnessContext: 'CCTV angle or multiple witnesses placed you at the scene.',
        consequence: 'Certain drop-offs shut temporarily; old contacts ask you to lie low outside town.',
      };
    case 3:
      return {
        label: 'Named',
        witnessContext: 'Your name is circulating across Bradford and Leeds circles.',
        consequence: 'Direct confrontation risks rise; clearing debt requires calling in scarce favours.',
      };
  }
}
