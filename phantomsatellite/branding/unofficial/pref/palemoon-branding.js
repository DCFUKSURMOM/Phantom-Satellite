/* This Source Code Form is subject to the terms of the Mozilla Public
   License, v. 2.0. If a copy of the MPL was not distributed with this
   file, You can obtain one at http://mozilla.org/MPL/2.0/. */

pref("app.vendorURL", "https://github.com/DCFUKSURMOM/Phantom-Satellite"); //use github page for vendor url
pref("browser.identity.ssl_domain_display", 1);
pref("browser.newtab.url","about:newtab");
pref("extensions.getMoreThemesURL", "https://addons.palemoon.org/themes/");
pref("extensions.update.autoUpdateDefault", true);
pref("extensions.getAddons.maxResults", 10);
pref("extensions.getAddons.cache.enabled", false);
pref("dom.max_chrome_script_run_time", 90);
pref("dom.max_script_run_time", 20);
pref("plugin.default.state", 2);
pref("plugin.expose_full_path", true);
pref("dom.ipc.plugins.timeoutSecs", 20);
pref("nglayout.initialpaint.delay", 300);
pref("image.mem.max_ms_before_yield", 50);
pref("image.mem.decode_bytes_at_a_time", 65536);

pref("services.sync.serverURL","");
pref("services.sync.jpake.serverURL","");
pref("services.sync.termsURL", "");
pref("services.sync.privacyURL", "");
pref("services.sync.statusURL", "");
pref("services.sync.syncKeyHelpURL", "");
pref("services.sync.APILevel", 1);

pref("accessibility.force_disabled", 1);
pref("devtools.selfxss.count", 5);
pref("app.releaseNotesURL", "https://github.com/DCFUKSURMOM/Phantom-Satellite/releases/latest"); //use github release page for release notes
pref("app.update.enabled", false);
pref("app.update.url", "");
pref("general.useragent.compatMode", 2);
pref("general.useragent.compatMode.firefox", true); //firefox compatibility mode by default (improves website compatibility)
pref("layers.acceleration.enabled", false); //no longer enabled by default, does not work properly on PowerPC
pref("network.captive-portal-service.enabled", true); //captive portal (browser based wifi login) support by default
pref("privacy.GPCheader.enabled", true); //tell sites to not share or sell data by default
pref("canvas.poisondata", true); //poison canvas data by default
pref("general.warnOnAboutConfig", false); //nuke about:config warning
pref("xpinstall.whitelist.required", true); //warn when sites try to install extentions
pref("browser.display.prefers_color_scheme", 2); //tell websites to use dark mode by default
pref("browser.display.document_color_use", 1); //dont override site colors if the os has a high contrast theme set
pref("browser.tabs.warnOnClose", false); //dont warn on closing multiple tabs
pref("browser.tabs.warnOnCloseOtherTabs", false); //dont warn on closing multiple tabs
pref("browser.feedback.url", "https://github.com/DCFUKSURMOM/Phantom-Satellite/issues"); //use github issues page for feedback