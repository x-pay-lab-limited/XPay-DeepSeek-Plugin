# XPay Payments data handling

Publisher: X PAY LAB LIMITED. Contact: support@x-pay.llc.

This community plugin runs inside the user's DeepSeek Harness installation. It does not read files, environment variables, wallet credentials or other conversation messages. It does not create analytics events or store user profiles.

Budget calculations, unsigned payment-requirement comparisons and integration guidance run locally. Public capability and status queries contact facilitator-xpay.llc. An existing Base transaction lookup sends the supplied public transaction hash to that same service. No other destination is fetched. Network requests expose the requesting device's IP address and normal connection metadata to XPay and its infrastructure providers. Those providers may keep operational/security logs under their own policies; this plugin does not set their retention periods.

The host and configured model provider may process prompts, tool arguments and tool results under their respective terms and privacy notices. Do not enter API keys, private keys, recovery phrases, signed payment authorizations or confidential customer records in prompts.

No signing, token approval, settlement, custody, automatic purchase or paid API call is performed by this plugin. Separate merchant checkout software has its own data-handling notice and customer wallet confirmation.

Website: https://x-pay.llc/ · Product: https://app-x-pay.llc/ · Facilitator: https://facilitator-xpay.llc/
