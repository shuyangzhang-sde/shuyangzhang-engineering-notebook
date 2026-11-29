(() => {
  const keywords = new Set(('SELECT FROM WHERE AND OR NOT AS ON JOIN INNER LEFT RIGHT FULL OUTER CROSS USING GROUP BY ORDER HAVING LIMIT OFFSET ASC DESC DISTINCT ALL UNION INTERSECT EXCEPT WITH RECURSIVE INSERT INTO VALUES UPDATE SET DELETE RETURNING CREATE ALTER DROP TABLE INDEX UNIQUE IF EXISTS PRIMARY KEY FOREIGN REFERENCES CONSTRAINT DEFAULT NULL IS IN BETWEEN LIKE ILIKE CASE WHEN THEN ELSE END TRUE FALSE EXPLAIN ANALYZE VERBOSE BUFFERS COSTS FORMAT BRIN BTREE HASH GIN GIST SPGIST INCLUDE CONCURRENTLY PARTITION OVER FILTER WINDOW ROWS RANGE UNBOUNDED PRECEDING FOLLOWING CURRENT ROW NULLS FIRST LAST CONFLICT DO NOTHING BEGIN COMMIT ROLLBACK TRUNCATE CASCADE TIMESTAMP TIMESTAMPTZ INTERVAL INTEGER INT BIGINT SMALLINT TEXT VARCHAR BOOLEAN NUMERIC DECIMAL DOUBLE PRECISION REAL SERIAL BIGSERIAL DATE TIME JSON JSONB UUID').split(' '));
  const tokenPattern = /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"|\$\d+|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b|[A-Za-z_][A-Za-z_0-9$]*|::|>=|<=|<>|!=|\|\||[-+*/%=<>]|\s+|.)/g;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('../css/sql-highlight.css?v=2', document.currentScript.src).href;
  document.head.append(stylesheet);
  function highlight() {
  document.querySelectorAll('main pre code, main code.language-sql, main .database-sql code, main .brin-condition').forEach(code => {
    const text = code.textContent;
    const language = code.className;
    const container = code.closest('.database-code,.bq-example-code');
    const label = container?.querySelector('.database-code-label,:scope > div');
    const declaredSql = code.classList.contains('brin-condition') || /language-sql|lang-sql/.test(language) || label?.textContent.trim() === 'SQL';
    const otherLanguage = /language-(?!sql\b)\w+/.test(language);
    const looksSql = /^\s*(?:--[^\n]*\n\s*)*(?:SELECT|CREATE|EXPLAIN|INSERT|UPDATE|DELETE|ALTER|DROP|WITH|TRUNCATE)\b/i.test(text);
    if (otherLanguage || (!declaredSql && !looksSql)) return;
    if (label && label.textContent.trim() !== 'SQL') return;
    const fragment = document.createDocumentFragment();
    for (const match of text.matchAll(tokenPattern)) {
      const token = match[0];
      let type;
      if (token.startsWith('--') || token.startsWith('/*')) type = 'comment';
      else if (token.startsWith("'")) type = 'string';
      else if (token.startsWith('"')) type = 'identifier';
      else if (/^(?:\d|\$\d)/.test(token)) type = 'number';
      else if (keywords.has(token.toUpperCase())) type = 'keyword';
      else if (/^[A-Za-z_]/.test(token)) {
        const remainder = text.slice(match.index + token.length);
        type = /^\s*\(/.test(remainder) ? 'function' : 'identifier';
      } else if (/^(?:::|>=|<=|<>|!=|\|\||[-+*/%=<>])$/.test(token)) type = 'operator';
      if (type) {
        const span = document.createElement('span');
        span.className = `sql-token sql-token-${type}`;
        span.textContent = token;
        fragment.append(span);
      } else fragment.append(document.createTextNode(token));
    }
    code.replaceChildren(fragment);
    code.classList.add('sql-highlight');
  });
  }
  highlight();
  document.addEventListener('sql-content-updated', highlight);
})();
