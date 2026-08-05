import { ALL_FORM_KEYS } from '../../../src/forms/seo';

export default function onBeforePrerenderStart() {
  return ALL_FORM_KEYS.map(key => `/form/${key}`);
}
