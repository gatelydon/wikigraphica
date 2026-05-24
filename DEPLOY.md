# Deployment

GitHub `gatelydon/wikigraphica:main` is the production source of truth for Wikigraphica application code. `mbbbackus/wikigraphica` is kept as `upstream` for reference only.

Production runs on the dedicated droplet:

- Host: `root@146.190.134.108`
- Path: `/opt/wikigraphica`
- Service: `wikigraphica.service`
- Env: `/opt/wikigraphica/.env.production` (not committed)
- Generated DB/images: `/opt/wikigraphica/data/` (not committed)

Deploy code only with:

```bash
./scripts/deploy-prod.sh
```

The deploy script fetches `origin/main`, hard-resets the production checkout to that commit, removes stray untracked code/assets while preserving `.env.production` and `data/`, installs dependencies with Bun, and restarts the service.

Do not manually `scp` source files to production. If generated data/images need to move, sync `data/` explicitly as data, not as app code.
