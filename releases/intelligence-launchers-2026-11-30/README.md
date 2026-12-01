# Terqyn Intelligence launcher release — 2026-11-30

Production rollout checkpoint for the shared Terqyn Intelligence launcher and public support route.

## Production baseline

- Vercel project: `terqyn-flagship`
- Production deployment: `dpl_28Lvz28ZF2aayx1p32qHpZAFFJRC`
- Canonical HQ: https://terqyn.com
- Reconciled source baseline: `dpl_5rGazsrUYjaR3rDivtRTEBgFxjLz`
- Approved rename archive: `releases/agent-names-2026-11-23`

## Included changes

- Replaces user-visible **Summon** launcher labels with **Intelligence**.
- Adds compact 52–54px touch targets and site-specific graphics/motion.
- Preserves stable internal agent IDs while displaying Vela, Mina, Soryn, Ryx, Nova, Reid, Luca, Atlas, Axel, and Jett.
- Keeps public conversations chat-only; the public route strips client-supplied action/tool fields.
- Adds deterministic, server-side recommendations from an approved public catalog with canonical URLs.
- Adds honest no-match handling and a persistent https://terqyn.com reference.
- Preserves dedicated Nexus and Forge workflows outside the public chat route.

Production validation covered launcher opening, roster visibility, chat-only denial, relevant referral, honest no-match, and nondisclosure.
