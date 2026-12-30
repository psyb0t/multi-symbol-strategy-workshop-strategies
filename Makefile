# The site in website/ is built from docs/ and the strategy directories. Node
# runs in a container pinned by digest, and pnpm refuses packages younger than
# the age limit in website/pnpm-workspace.yaml.
DOCS_NODE_IMAGE := node:24.21.0-bookworm-slim@sha256:d6aa754f16b3197301076f047b5def2f02ea1dbbc2ca920407d46d7ec7f87b20
DOCS_CACHE := .testing/docs-cache

DOCS_RUN := docker run --rm --init --cap-drop ALL --security-opt no-new-privileges:true \
	--user "$(shell id -u):$(shell id -g)" -e HOME=/tmp -e COREPACK_HOME=/cache/corepack \
	-v "$(CURDIR)/$(DOCS_CACHE):/cache" \
	-v "$(CURDIR):/work:ro" -v "$(CURDIR)/website:/work/website" -w /work/website

.PHONY: help docs-build docs-test docs-lock

help: ## List the targets
	@awk -F ':.*## ' '/^[a-z-]+:.*## / { printf "%-12s %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

# The install step downloads the locked packages. The build has no network, and
# fails on a broken link or anchor.
docs-build: | $(DOCS_CACHE) ## Build the site and its llms files into website/build
	$(DOCS_RUN) $(DOCS_NODE_IMAGE) corepack pnpm install --frozen-lockfile --ignore-scripts --store-dir /cache/pnpm
	$(DOCS_RUN) --network none $(DOCS_NODE_IMAGE) corepack pnpm run build

docs-test: | $(DOCS_CACHE) ## Test how the site's pages are generated
	$(DOCS_RUN) --network none $(DOCS_NODE_IMAGE) node --test

docs-lock: | $(DOCS_CACHE) ## Refresh website/pnpm-lock.yaml from website/package.json
	$(DOCS_RUN) $(DOCS_NODE_IMAGE) corepack pnpm install --lockfile-only --ignore-scripts --store-dir /cache/pnpm

$(DOCS_CACHE):
	mkdir -p "$@"
