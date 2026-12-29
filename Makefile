.PHONY: verify dev deploy
verify:
	node scripts/verify.mjs
dev:
	npx wrangler@4.177.0 dev
deploy: verify
	npx wrangler@4.177.0 deploy
