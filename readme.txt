=== INFOS10 Affiliate Cards ===
Contributors: infos10
Tags: affiliate, product cards, country links, popup
Requires at least: 5.8
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.5.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Create responsive affiliate product cards with country-specific affiliate links and automatic product popups.

== Features ==
* Reusable product cards with shortcode [infos10_product id="123"]
* Country-specific affiliate URLs using Cloudflare CF-IPCountry; default URL is fallback
* Automatic product popups with post targeting, country targeting, delay, frequency, position and device controls
* Searchable country checkbox targeting with Select All and Clear All
* Popup close button, Escape key and affiliate disclosure
* Responsive layouts and click tracking

== Installation ==
1. Upload the plugin folder to the /wp-content/plugins/ directory.
2. Activate the plugin through the Plugins menu.
3. Create products under INFOS10 Products and use the shortcode shown in the product list.

== Changelog ==
= 1.5.1 =
* Updated readme compatibility and stable version metadata for WordPress.org automated scanning.
* Renamed the plugin to INFOS10 Affiliate Cards and prepared the new directory slug infos10-affiliate-cards.
* Enqueued frontend and admin CSS/JavaScript assets instead of printing style and executable script tags directly.
* Preserved existing product post type, metadata keys, AJAX action and shortcode for existing site data compatibility.
