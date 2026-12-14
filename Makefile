# Jellynizer Makefile

.PHONY: help run frontend-dev build test podman-build podman-up podman-down clean

help: ## Display this help screen
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; ${NF}==1 {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}    '

run: ## Run the Rust backend server
	cargo run

frontend-dev: ## Run the React frontend development server
	cd frontend && npm run dev

build: ## Build the Rust backend in release mode
	cargo build --release

test: ## Run all backend tests
	cargo test

podman-build: ## Build the container image with Podman
	podman build -t jellynizer:latest . --no-cache

podman-up: ## Run the project with Podman Compose
	podman compose up -d

podman-down: ## Stop and remove the Podman Compose containers
	podman compose down

clean: ## Clean build artifacts
	cargo clean
	rm -rf target/
	rm -rf frontend/dist/