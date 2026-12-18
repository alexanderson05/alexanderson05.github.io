export const SUPPORTED_LANGUAGES = ['en', 'fa'];
export const TERMINAL_COMMANDS = ['help','whoami','about','skills','projects','services','education','languages','github','contact','clear'];

export function normalizeLanguage(value) {
  return SUPPORTED_LANGUAGES.includes(value) ? value : 'fa';
}

export function getPath(object, path) {
  return path.split('.').reduce((value, key) => value?.[key], object);
}

export function validateInquiry(values, messages) {
  const errors = {};
  const required = ['name','category','description','method','details'];
  for (const field of required) {
    if (!String(values[field] ?? '').trim()) errors[field] = messages.required;
  }
  if (!errors.description && String(values.description).trim().length < 20) {
    errors.description = messages.short;
  }
  if (!values.consent) errors.consent = messages.consent;
  if (values.company || (values.elapsedMs !== undefined && values.elapsedMs < 1200)) {
    errors.spam = messages.spam;
  }
  return errors;
}

export function buildInquiryBrief(values, labels) {
  const lines = [
    labels.title,
    '',
    `${labels.name}: ${values.name.trim()}`,
    `${labels.category}: ${values.category}`,
    `${labels.description}:`,
    values.description.trim(),
    ''
  ];
  if (values.timeframe?.trim()) lines.push(`${labels.timeframe}: ${values.timeframe.trim()}`);
  if (values.budget?.trim()) lines.push(`${labels.budget}: ${values.budget.trim()}`);
  lines.push(`${labels.method}: ${values.method}`);
  lines.push(`${labels.details}: ${values.details.trim()}`);
  return lines.join('\n');
}

export function parseTerminalCommand(raw) {
  const command = String(raw ?? '').trim().toLowerCase().split(/\s+/)[0] || '';
  return TERMINAL_COMMANDS.includes(command) ? command : null;
}

export function flattenKeys(value, prefix = '', output = []) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => flattenKeys(item, `${prefix}[${index}]`, output));
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => flattenKeys(item, prefix ? `${prefix}.${key}` : key, output));
  } else {
    output.push(prefix);
  }
  return output;
}
