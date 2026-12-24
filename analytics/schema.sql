CREATE TABLE IF NOT EXISTS counts(day TEXT, surface TEXT, app TEXT, action TEXT, total INTEGER NOT NULL, PRIMARY KEY(day,surface,app,action)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS seen(day TEXT, visitor TEXT, PRIMARY KEY(day,visitor)) WITHOUT ROWID;
CREATE TRIGGER IF NOT EXISTS unique_daily AFTER INSERT ON seen BEGIN
INSERT INTO counts VALUES(NEW.day,'web','apps','daily_unique',1) ON CONFLICT DO UPDATE SET total=total+1;
END;
