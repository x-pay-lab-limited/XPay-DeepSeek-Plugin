import { defineTool } from '@deepseek-ai/dsh-tools';
import { TOOLS, callTool, readPublicJson } from './lib/payments.mjs';

export const name = 'xpay-payments';
export const inject = ['tools'];

export function createTools(read = readPublicJson) {
  return TOOLS.map(definition => defineTool({
    name: definition.name,
    description: definition.description,
    parameters: Object.fromEntries(Object.entries(definition.inputSchema.properties).map(([key, schema]) => [key, {
      type: schema.type === 'integer' ? 'number' : schema.type,
      required: definition.inputSchema.required.includes(key),
      description: schema.enum ? `Choose ${schema.enum.join(' or ')}.` : `XPay ${key.replaceAll('_', ' ')}.`,
    }])),
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{type: 'text', text: value}],
    },
    async execute(args, execution) {
      execution?.signal?.throwIfAborted();
      const scopedRead = url => read(url, execution?.signal);
      return JSON.stringify(await callTool(definition.name, args, scopedRead));
    },
  }));
}

export function apply(ctx) {
  for (const tool of createTools()) ctx.tools.register(tool);
}
