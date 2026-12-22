import type { AbstractIntlMessages } from 'next-intl';

export function pickProductMessages(
  messages: AbstractIntlMessages,
  productKey: string,
  namespaces: readonly string[],
): AbstractIntlMessages {
  const product = messages[productKey];
  if (!product || typeof product !== 'object') {
    return {};
  }
  const picked: Record<string, unknown> = {};
  for (const ns of namespaces) {
    if (ns in product) {
      picked[ns] = (product as Record<string, unknown>)[ns];
    }
  }
  return { [productKey]: picked } as AbstractIntlMessages;
}
