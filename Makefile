.PHONY: verify dev deploy
verify:
	node scripts/verify.mjs
	node --no-warnings --test test/*.test.mjs
dev:
	npx wrangler@4.177.0 dev
deploy: verify
	npx wrangler@4.177.0 deploy
