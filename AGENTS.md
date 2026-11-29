# Äventyrsklubben

This checkout belongs to **Äventyrsklubben**, a separate Site forked from the
published Äventyrsbordet prototype. Continue work here. Preserve the destination
project ID in `.openai/hosting.json`; never replace it with the source Site ID.
Do not push or deploy this checkout to Äventyrsbordet.

The app uses its own `aventyrsklubben-v1` browser storage namespace and export
filenames. Do not read, migrate, replace, or clear `aventyrsbordet-v1`
automatically. Users can explicitly export/import copies when they want to.

Current new generation uses engine 3, content edition 2. Published content
edition 1 is preserved in `modular-content-v1.js` and `modular-engine-v1.js`.
Keep those contracts immutable so older saved adventures remain readable and
editable without silently changing their facts or their edition.

Count compatible combinations of conflict, structure and functional focus.
Names, environment and prose changes do not establish distinct adventures.
Preserve actual agency, resources, evidence and consequences when substituting
components. Reject incompatible combinations rather than inventing a reason
that changes the focus's properties.

Keep preparation separate from actual play. Viewing a location creates no
history; recorded effects require an active scene and explicit confirmation
that they occurred. Preserve later changes when retracting an earlier outcome.
