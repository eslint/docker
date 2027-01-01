# Changelog

## [1.0.0](https://github.com/eslint/docker/compare/docker-v0.2.0...docker-v1.0.0) (2027-01-01)


### ⚠ BREAKING CHANGES

* Add language and dialect metadata to Docker rules ([#28](https://github.com/eslint/docker/issues/28))

### Bug Fixes

* Add language and dialect metadata to Docker rules ([#28](https://github.com/eslint/docker/issues/28)) ([fce74b2](https://github.com/eslint/docker/commit/fce74b229bc3639fa264daf7548fac91d251e226))
* allow selectors as keys in `DockerRuleVisitor` ([#33](https://github.com/eslint/docker/issues/33)) ([0c2ca16](https://github.com/eslint/docker/commit/0c2ca16e7a6a8953d62fbc679e83c92af5efb2b1))
* remove `Comment` and `ParserDirective` from `DockerRuleVisitor` ([#34](https://github.com/eslint/docker/issues/34)) ([3818544](https://github.com/eslint/docker/commit/38185446aee44a57ba8c6b7cc76e42ffbe4ccd75))

## [0.2.0](https://github.com/eslint/docker/compare/docker-v0.1.0...docker-v0.2.0) (2026-12-11)


### ⚠ BREAKING CHANGES

* `docker/recommended` no longer sets `files` or `language`. Add `files` and `language: "docker/dockerfile"` to the config object that extends it.
* Stop passing parent to visitor functions during traversal ([#20](https://github.com/eslint/docker/issues/20))

### Bug Fixes

* `validateLanguageOptions` type signature ([#19](https://github.com/eslint/docker/issues/19)) ([3c60042](https://github.com/eslint/docker/commit/3c6004205835f104a34cf4aa4695057afaedf86d))
* Remove files and language from recommended config ([#24](https://github.com/eslint/docker/issues/24)) ([6de8377](https://github.com/eslint/docker/commit/6de837728203b2c6e7ed0e643bdccd134499ac5e))
* Stop passing parent to visitor functions during traversal ([#20](https://github.com/eslint/docker/issues/20)) ([09a7f5b](https://github.com/eslint/docker/commit/09a7f5be6a7b9c212d62d517ff24f3bc5d63ff59))

## 0.1.0 (2026-12-10)


### Features

* add consistent-instruction-casing rule ([#5](https://github.com/eslint/docker/issues/5)) ([9d17db2](https://github.com/eslint/docker/commit/9d17db2b76a678861066b58c83d4b4d164782398))
* add dockerfile language ([#3](https://github.com/eslint/docker/issues/3)) ([acbcdd2](https://github.com/eslint/docker/commit/acbcdd253464ccdf679c6ab6736a6d3060d6451a))
* add Dockerfile parser ([#2](https://github.com/eslint/docker/issues/2)) ([3ce8b2f](https://github.com/eslint/docker/commit/3ce8b2f3cc0147dcb3c5139d78b6afc9e916efa8))
* add no-apt-get-upgrade rule ([#6](https://github.com/eslint/docker/issues/6)) ([c4d8f0e](https://github.com/eslint/docker/commit/c4d8f0e0e0ca1c542d07f9801ade76561c992c00))
* add no-cd-in-run rule ([#7](https://github.com/eslint/docker/issues/7)) ([e671d50](https://github.com/eslint/docker/commit/e671d50bd45ef8d7e5e87eb6039d9364efc39dc9))
* add no-duplicate-instructions rule ([#8](https://github.com/eslint/docker/issues/8)) ([a45f90d](https://github.com/eslint/docker/commit/a45f90d629809b2c761ede8b78c12467d45dfab8))
* add no-maintainer rule ([#9](https://github.com/eslint/docker/issues/9)) ([c48f0cd](https://github.com/eslint/docker/commit/c48f0cd743744e20093d122f87abac4dcccf3385))
* add no-sudo rule ([#10](https://github.com/eslint/docker/issues/10)) ([c15c19d](https://github.com/eslint/docker/commit/c15c19d34d73bafd4a73c45c316c0546c6b0a1bc))
* add prefer-copy-over-add rule ([#11](https://github.com/eslint/docker/issues/11)) ([aba21f9](https://github.com/eslint/docker/commit/aba21f95c13f1613ddfc7522c1acb54f15ee0d2d))
* add prefer-exec-form rule ([#12](https://github.com/eslint/docker/issues/12)) ([52a065d](https://github.com/eslint/docker/commit/52a065d2260a303e929b5dd3e280e1e0a41b3e5b))
* add require-absolute-workdir rule ([#13](https://github.com/eslint/docker/issues/13)) ([a95123d](https://github.com/eslint/docker/commit/a95123d892929b72ec6244a8582982e493106bd7))
* add require-image-tag rule ([#14](https://github.com/eslint/docker/issues/14)) ([4bb388a](https://github.com/eslint/docker/commit/4bb388aa4bfc5ac7df60db8abacb5053ffac5e73))
