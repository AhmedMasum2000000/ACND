-- SQLite demonstration with simulated ticket scans. Run in an empty database.
-- Each accepted entry admits one single-use ticket. No group passes here.
CREATE TEMP TABLE scans(
 event_id TEXT PRIMARY KEY NOT NULL, show_id TEXT NOT NULL, ticket TEXT NOT NULL,
 accepted INTEGER NOT NULL CHECK(accepted IN (0,1)), scanned_utc TEXT NOT NULL);
INSERT INTO scans VALUES
 ('a','night1','00421',1,'2026-01-02T17:59:00Z'),
 ('b','night1','00421',1,'2026-01-02T18:01:00Z'),
 ('c','night1','00422',0,'2026-01-02T18:02:00Z'),
 ('d','night1','00423',1,'2026-01-02T18:03:00Z'),
 ('e','night2','00421',1,'2026-01-03T17:59:00Z');
-- Replay the identical upload. Reject a changed payload in the staging process before this step.
INSERT INTO scans VALUES ('a','night1','00421',1,'2026-01-02T17:59:00Z')
 ON CONFLICT(event_id) DO NOTHING;
CREATE TEMP VIEW gate_report AS
SELECT show_id, COUNT(*) AS scans, SUM(accepted) AS accepted_reads,
 COUNT(DISTINCT CASE WHEN accepted=1 THEN ticket END) AS unique_tickets,
 SUM(1-accepted) AS rejected FROM scans GROUP BY show_id;
-- Expected night1 4,3,2,1 and night2 1,1,1,0
SELECT * FROM gate_report ORDER BY show_id;
