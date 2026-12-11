# Gallery Configurator deployment

For changes to the full Gallery Configurator, deploy to the Bergen Design redesign test site (round-disc-bbl6.squarespace.com) as part of the same task when the build, repository tests, and relevant feature checks pass. Jay has authorized this workflow for this plugin and site. Honor any instruction to hold deployment or work locally.

Commit and push the tested source and CDN bundle to the active full-configurator branch. Verify the commit-pinned jsDelivr asset matches the tested bundle. Read the current site injection and homepage editor injection, update the existing plugin URLs in place, and preserve saved configurations and all other injection content. Reload the site, verify both installed pins, and report the test URL and commit. If a check fails, fix it and rerun the checks before deployment.
