<p align="center"><img src="https://app-x-pay.llc/deepseek/xpay.png" alt="XPay" width="112"></p>

# XPay Payments for DeepSeek Harness

Connect DeepSeek Harness to XPay's public Base and BNB payment information. Compare unsigned x402 payment requirements, estimate request budgets using exact decimal arithmetic, inspect advertised capabilities and read an existing Base transaction record.

Published by **X PAY LAB LIMITED**. This is an independently developed community integration. It is not an endorsement, certification or partnership announcement from DeepSeek.

## Install

Requires DeepSeek Harness **0.3.0-rc.4** (supported range `>=0.3.0-rc.4 <0.4.0`) and a compatible Node.js runtime. In a terminal where `dsh` is available:

```sh
dsh plugin --profile xpay add https://app-x-pay.llc/deepseek/dsh-plugin-xpay-payments-1.0.0.tgz
dsh --profile xpay --dump-config
dsh --profile xpay
```

Or download the archive from the same official XPay address and install the downloaded `.tgz` with `dsh plugin --profile xpay add ./dsh-plugin-xpay-payments-1.0.0.tgz`.

The bundle contains ready-to-run JavaScript. It has no installation scripts or build step. The plugin needs no XPay API key. Your Harness model setup remains separate and may require model-provider credits; installing this plugin does not purchase credits or change billing.

If your profile already exposes another XPay connector with these tool names, disable that connector before enabling this bundle to avoid duplicate registrations.

## Tools

| Tool | Purpose |
| --- | --- |
| `xpay_capabilities` | Read currently advertised Base or BNB x402 support. |
| `xpay_facilitator_status` | Read a point-in-time public facilitator status report. |
| `xpay_base_transaction` | Read an existing Base transaction record from XPay. |
| `xpay_inspect_requirements` | Compare unsigned payment terms with an expected URL, recipient, network, asset and maximum amount. |
| `xpay_estimate_spend` | Calculate per-request spending and compare it with a supplied budget. |
| `xpay_integration_guide` | Get network settings and implementation guidance. |

## Try it

1. “Use XPay to check the currently advertised x402 capabilities on Base.”
2. “Use XPay to estimate 2,500 Base requests at 0.0025 USDC each with a 7 USDC budget.”
3. “Show XPay's BNB integration guide and token decimals.”

## Payment boundaries

These tools do not connect to a wallet, sign authorizations, approve tokens, transfer funds, create checkouts or settle payments. A status response is not proof of settlement readiness. A transaction record is not an independently verified receipt or evidence of resource delivery. Unsigned requirement comparison does not authenticate the merchant or validate a signature. Budget estimates exclude gas and additional service fees.

Public reads are restricted to a fixed allowlist on `facilitator-xpay.llc`, with request deadlines, response-size limits and redirects rejected. No model-supplied URL is fetched. Local calculation inputs remain in the local plugin, subject to the host/model provider's processing. See [data handling](PRIVACY.md).

## Links and support

- Main website: https://x-pay.llc/
- XPay applications: https://app-x-pay.llc/
- Plugin documentation and download: https://app-x-pay.llc/deepseek/
- Existing remote MCP connector: https://app-x-pay.llc/mcp
- Facilitator and documentation: https://facilitator-xpay.llc/
- Support: support@x-pay.llc

To remove: `dsh plugin --profile xpay remove dsh-plugin-xpay-payments`.

## Licence

MIT. The XPay logo remains the property of its owner; its inclusion identifies this XPay integration.
