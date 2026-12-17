## [2.10.3](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.10.2...2.10.3) (2026-12-17)


### Bug Fixes

* show or hide Pay Later as the checkout total changes ([afd9dee](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/afd9dee8985d69852e748bb39640772f82ed6795))

## [2.10.2](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.10.1...2.10.2) (2026-12-08)


### Bug Fixes

* whitelist iwocapay-static.iwoca.com under script-src-elem ([2025bdb](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/2025bdb318175c09883e54c5153c3391648c8816))

## [2.10.1](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.10.0...2.10.1) (2026-12-08)


### Bug Fixes

* stop GitHub release notes re-posting the entire commit history ([bdb3d84](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/bdb3d8457339974b43b4d09cf3666054ca15f839))

# [2.10.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.9.4...2.10.0) (2026-11-24)


### Features

* lower the Pay Later minimum order to £10 (IP-3818) ([c65756a](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/c65756a84e86f168ea31183d596a6ceb663023ef))

## [2.9.4](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.9.3...2.9.4) (2026-11-23)


### Bug Fixes

* cancel the iwocaPay order as soon as the buyer returns to the cart ([0d2b47c](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/0d2b47c74d953aad240c95a41c861b96201411b8))

## [2.9.3](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.9.2...2.9.3) (2026-10-19)


### Bug Fixes

* make iwocaPay order cancellation work end to end, and stop the callback 500 (IWPS-630) ([79e2e2f](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/79e2e2f8f3b48e7ec166fe37995450baf1cd091f))

## [2.9.2](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.9.1...2.9.2) (2026-10-06)


### Bug Fixes

* keep approved iwocaPay orders alive until the buyer draws down ([6c44a4c](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/6c44a4ceb7e6ff800ab0834166b33fd054122f87))

## [2.9.1](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.9.0...2.9.1) (2026-09-30)


### Bug Fixes

* stop cart scripts racing requirejs-config on checkout (IWPS-582); nonce banner script for CSP ([0a73410](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/0a734106a4244b3249e26c72c937a5a731cc9988))

# [2.9.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.8.1...2.9.0) (2026-08-12)


### Features

* gate Magento banner view events on visibility (IntersectionObserver) ([54d6485](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/54d64854842109efa9151292abcbc155fe4ca533))

## [2.8.1](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.8.0...2.8.1) (2026-08-04)


### Bug Fixes

* surface 30-day interest and amount on cart banner ([596b491](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/596b49109c3da337021666fe78a68d90bf07ffcc))

# [2.8.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.7.0...2.8.0) (2026-08-03)


### Features

* cart banner tracking + fix SELLER_ENABLED_PRICING_BANNERS ([3f9ddb6](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/3f9ddb6230d683555179f44a512694c19b8759f1))

# [2.7.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.6.0...2.7.0) (2026-08-03)


### Features

* cart calculator banner — PageBuilder tile + checkout ([59711fc](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/59711fc1eb74329cf7e6f175dac9b7503f7ed1ba))

# [2.6.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.5.1...2.6.0) (2026-07-30)


### Features

* automatically report various failures to iwocaPay ([59e9573](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/59e9573dcca335d0ceb8c100c9cd3acfb5307bcc))

## [2.5.1](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.5.0...2.5.1) (2026-07-27)


### Bug Fixes

* recover success page on dropped/cross-device session ([76d1a1c](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/76d1a1c1b0eb436d19029bb6f5c3bf7831ec7c09))

# [2.5.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.4.0...2.5.0) (2026-07-21)


### Features

* per-duration price banner config with per-term interest and VAT ([09ff2b8](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/09ff2b8a69ddd6a1aeb6985de5c1b6a423204eda))

# [2.4.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.3.3...2.4.0) (2026-06-25)


### Features

* persist view-event dedup via localStorage ([eca234e](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/eca234e9d76fbe828ad8201ae7c96f6cc9685dbd))

## [2.3.3](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.3.2...2.3.3) (2026-06-25)


### Bug Fixes

* add daily heartbeat version report ([d3d401b](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/d3d401bd9588c8b57d3e14e4dcd91ce5cdbc3b13))

## [2.3.2](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.3.1...2.3.2) (2026-06-22)


### Bug Fixes

* validate credentials fields on save payment settings ([b57f9e1](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/b57f9e1e17a2794ee59fff76e92c45e620ed9948))

## [2.3.1](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.3.0...2.3.1) (2026-06-15)


### Bug Fixes

* update banner config wording to external language (IP-3268) ([b47afe1](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/b47afe13e97896f271a4c750645157b78847cd0b))

# [2.3.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.2.0...2.3.0) (2026-06-09)


### Features

* add spending limit banner event tracking ([841e253](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/841e2531dcf5478654b5b183632bf1d972cd7a2f))

# [2.2.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.1.0...2.2.0) (2026-06-09)


### Features

* Add integration event tracking for banners ([ef20c41](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/ef20c414f6be140ae0ec467d82477841eaa2d2e9))

# [2.1.0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.0.1...2.1.0) (2026-06-08)


### Features

* Add Page Builder banners and PLP/PDP pricing banners ([d1839b0](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/d1839b0abd1b84841e5d89d5559f761d0f20ec37))

## [2.0.1](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/compare/2.0.0...2.0.1) (2026-06-02)


### Bug Fixes

* remove version from composer.json for packagist compatibility ([2516eab](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/2516eab6756976073afe5e08a85e19eea3d75e40))

# 1.0.0 (2026-06-02)


### Bug Fixes

* also cancel order in iwocaPay database ([c7a1dc5](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/c7a1dc51055ec63f16689da6373da42407730855))
* prevent empty cart after iwocapay checkout ([98764be](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/98764beb51cb6ad8a7ba0715f9e889b04cc8ad4c))


### Features

* add sorting order ([cf948d3](https://git.iwoca.co.uk/iwoca/iwocapay/iwocapay-magento-payment-gateway/commit/cf948d36cabd3120622ae882a6ef3408229f0dae))
