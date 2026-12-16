# Content import scripts (not used by the build)

How `src/data/wp/*.json` was generated from the WP Engine backup (2026-12-15):

1. Load `wp-content/mysql.sql` into MariaDB (`utf8mb4_0900_ai_ci` → `utf8mb4_unicode_ci`), database `wp`, table prefix `srw4n1_`.
2. `python3 export.py` — pages/posts with Yoast titles + descriptions, Divi tree parsed by `divi.py`
   (modules with `disabled="on"` or `disabled_on` ending in `on` are dropped — hidden on desktop).
3. `python3 transform.py` — relative links, image paths, form shortcodes → form components,
   `wpautop` (autop.py) for classic-editor posts, menus.

wp-config.php and stored form entries (lead PII) were never read or copied.
