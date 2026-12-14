export const services = {
  tree: ['Pruning', 'Tree removal'],
  gutter: ['Cleaning', 'Installation'],
};

export function validIntake(input) {
  return input != null && Object.hasOwn(services, input.industry) &&
    services[input.industry].includes(input.service) &&
    typeof input.postal === 'string' && /^\d{5}$/.test(input.postal) &&
    typeof input.advertising === 'boolean';
}
