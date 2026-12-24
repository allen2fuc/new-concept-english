.DEFAULT_GOAL := help
PORT ?= 8000
HOST ?= 127.0.0.1

.PHONY: help dev test
help:
	@echo 'make dev             启动练习页 http://$(HOST):$(PORT)/（Ctrl+C 停止）'
	@echo 'make dev PORT=8080   指定本地端口'
	@echo 'make test            运行题库与批改测试（需要 Node.js 18+）'
	@echo 'make help            查看命令'

dev:
	@echo '练习页：http://$(HOST):$(PORT)/'
	@python3 -m http.server $(PORT) --bind $(HOST) --directory web

test:
	@node --test tests/*.test.mjs
