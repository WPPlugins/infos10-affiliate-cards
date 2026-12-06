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

== Description ==

INFOS10 Affiliate Cards helps you create and manage reusable affiliate product cards on your WordPress website.

Create products from your WordPress dashboard and display them in posts and pages using a simple shortcode. Configure country-specific affiliate URLs, automatic product popups, responsive layouts and click tracking.

The plugin provides flexible settings for displaying affiliate products to visitors based on their country, selected pages and device type.

== Features ==

* Reusable affiliate product cards managed from the WordPress dashboard.
* Display product cards using a simple shortcode.
* Country-specific affiliate URLs.
* Cloudflare CF-IPCountry support for visitor country detection.
* Default affiliate URL fallback when a country-specific URL is unavailable.
* Automatic product popups with individual product settings.
* Target automatic popups to specific posts and pages using Post IDs.
* Country-based popup targeting.
* Searchable country checkbox selection.
* Select All and Clear All options for popup country targeting.
* Configure popup display delay from 0 to 300 seconds.
* Choose popup display frequency: every page visit, once per session or once every 24 hours.
* Choose popup position: center, bottom-left or bottom-right.
* Enable or disable popups for desktop, tablet and mobile devices.
* Popup close button and Escape key support.
* Affiliate disclosure below product cards and in popups.
* Responsive product card layouts.
* Optional affiliate button click tracking.
* View recorded click counts for products.

== Product Shortcode ==

Use the following shortcode to display an affiliate product card:

[infos10_product id="123"]

Replace 123 with the ID of your product.

Create products from the INFOS10 Products menu in your WordPress dashboard. Copy the shortcode from the product list and insert it into any post or page.

== Country-Specific Affiliate Links ==

Add different affiliate URLs for different countries.

The plugin can use the Cloudflare CF-IPCountry header to detect a visitor's country and select the matching affiliate URL.

If a matching country-specific URL is not available, the main Affiliate URL is used as the fallback.

Cloudflare IP Geolocation should be enabled for country detection.

== Automatic Product Popups ==

Enable automatic popups individually for your products.

Available popup settings include:

* Post targeting using comma-separated Post IDs.
* Country targeting with searchable country selection.
* Select All and Clear All country controls.
* Popup delay from 0 to 300 seconds.
* Display frequency settings.
* Center, bottom-left and bottom-right positions.
* Desktop, tablet and mobile device controls.
* Close button and Escape key support.
* Affiliate disclosure.

Leave the Post IDs field empty to show the popup on all eligible frontend pages and posts.

Leave all popup countries unchecked to show the popup in every country.

== Installation ==

1. Upload the plugin folder to the /wp-content/plugins/ directory.
2. Activate INFOS10 Affiliate Cards through the Plugins menu in WordPress.
3. Open INFOS10 Products in your WordPress dashboard.
4. Create a new affiliate product.
5. Add the product details, image and main affiliate URL.
6. Add country-specific affiliate URLs if required.
7. Configure automatic popup settings if required.
8. Save the product.
9. Copy the product shortcode and insert it into your posts or pages.

== Frequently Asked Questions ==

= How do I display an affiliate product card? =

Create a product from the INFOS10 Products menu and insert its shortcode into any post or page.

= Can I use different affiliate links for different countries? =

Yes. You can add country-specific affiliate URLs to your products.

= What happens if a country-specific affiliate URL is not available? =

The plugin uses the main Affiliate URL as a fallback.

= How does country detection work? =

The plugin uses the Cloudflare CF-IPCountry header to identify the visitor's country. Cloudflare IP Geolocation should be enabled in your Cloudflare account.

= Can I show automatic product popups on selected posts? =

Yes. Enter comma-separated Post IDs in the popup settings. Leave the field empty to show popups on all eligible frontend pages and posts.

= Can I select countries for automatic popups? =

Yes. You can search countries and select them using checkboxes. Select All and Clear All controls are also available. If no countries are selected, the popup can be shown in every country.

= Can I control popup frequency? =

Yes. You can choose every page visit, once per session or once every 24 hours.

= Can I control where the popup appears? =

Yes. Choose center, bottom-left or bottom-right.

= Can I disable popups on mobile devices? =

Yes. You can independently enable or disable popups for desktop, tablet and mobile devices.

= Does the plugin support click tracking? =

Yes. You can enable button click tracking and view the recorded click count for each product.

== Changelog ==

= 1.5.1 =
* Updated readme compatibility and stable version metadata for WordPress.org automated scanning.
* Renamed the plugin to INFOS10 Affiliate Cards and prepared the new directory slug infos10-affiliate-cards.
* Enqueued frontend and admin CSS/JavaScript assets instead of printing style and executable script tags directly.
* Preserved existing product post type, metadata keys, AJAX action and shortcode for existing site data compatibility.