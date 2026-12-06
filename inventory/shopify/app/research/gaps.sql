-- T4 gap scoring (gate R5: the ranking is this view's output, never hand-edited).
-- demand      = reviews across the category's listed apps (installs aren't public; reviews are the proxy)
-- unhappy     = share of reviews that are 1-3 stars, over apps where we have the page totals
-- open_field  = 1 / log10(leader's review count + 10): a thin leader scores higher
-- score       = log10(demand) * unhappy * open_field * 100
DROP VIEW IF EXISTS app_unhappy;
CREATE VIEW app_unhappy AS
SELECT a.handle, a.name, a.rating, a.review_count,
       SUM(n.page_total) AS neg, ROUND(1.0*SUM(n.page_total)/a.review_count, 3) AS neg_share
FROM apps a JOIN app_neg_totals n ON n.handle = a.handle
WHERE a.review_count > 0
GROUP BY a.handle;

DROP VIEW IF EXISTS gap_score;
CREATE VIEW gap_score AS
WITH cat AS (
  SELECT c.category, COUNT(*) AS apps, SUM(a.review_count) AS demand,
         MAX(a.review_count) AS leader, SUM(a.review_count < 50) AS thin_apps,
         ROUND(AVG(a.rating), 2) AS avg_rating
  FROM app_categories c JOIN apps a ON a.handle = c.handle GROUP BY c.category),
unh AS (
  SELECT c.category, SUM(u.neg) AS neg, SUM(u.review_count) AS rev, COUNT(*) AS sampled
  FROM app_categories c JOIN app_unhappy u ON u.handle = c.handle GROUP BY c.category)
SELECT cat.category, cat.demand, cat.leader, cat.avg_rating, cat.thin_apps,
       unh.sampled AS apps_with_neg_data,
       ROUND(1.0*unh.neg/unh.rev, 3) AS unhappy,
       ROUND(LOG10(cat.demand) * (1.0*unh.neg/unh.rev) * (1.0/LOG10(cat.leader + 10)) * 100, 2) AS score
FROM cat LEFT JOIN unh USING (category)
ORDER BY score DESC;
