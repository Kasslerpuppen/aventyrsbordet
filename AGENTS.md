# Äventyrsklubben

This checkout belongs to **Äventyrsklubben**, a separate Site forked from the
published Äventyrsbordet prototype. Continue work here. Preserve the destination
project ID in `.openai/hosting.json`; never replace it with the source Site ID.
Do not push or deploy this checkout to Äventyrsbordet.

The app uses its own `aventyrsklubben-v1` browser storage namespace and export
filenames. Do not read, migrate, replace, or clear `aventyrsbordet-v1`
automatically. Users can explicitly export/import copies when they want to.

New generation in the app uses engine 3, content edition 3: `story-content.js`
and `story-engine.js`. Story skeletons hold the starting problem and goal;
skins bind them to playable people, places, resources and obstacles.
Editions 1 and 2 remain readable through their existing compiler branches.
Keep published edition contracts immutable: saved adventures must not silently
change their facts, end conditions or edition.

Report skeletons, skins and supported bindings separately. A binding count is
not a count of distinct skeletons; one skeleton can support different concrete
adventures. Names and environment alone do not establish that difference.
Preserve actual agency, resources, evidence and consequences when substituting
components. Reject incompatible combinations rather than inventing a reason
that changes the focus's properties.

Keep preparation separate from actual play. Viewing a location creates no
history; recorded effects require an active scene and explicit confirmation
that they occurred. Preserve later changes when retracting an earlier outcome.
