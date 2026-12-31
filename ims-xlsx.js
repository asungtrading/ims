/* ims-xlsx.js — 엑셀(.xlsx) 파일 만들기 · 바깥 라이브러리 없음 (xl v3 · 2026-12-31 · 대화 Claude · 판정 2299 ~ 2301 · 2303 · 2304)
   쓰기: const blob = await imsXlsx([{ name, cols: [{ title, type, width }], rows: [[…], …], head: true }, …]);  → imsXlsxSave(blob, "이름.xlsx")
     type: text · bool · int · qty · money · price(소수 넷째 자리까지) · pct(32.2 = 32.2 % 로 받는다) · date("YYYY-MM-DD" 를 받아 엑셀의 진짜 날짜로 · 그 꼴이 아니면 글자) — 그 밖은 text
     rows 는 줄의 배열 또는 { length, at(i) }(xl v2 — 백만 줄을 한꺼번에 펼치지 않게)
     head: false 면 제목 줄 · 필터 · 틀 고정이 없다(안내 시트) · 안내 시트의 칸은 값의 꼴대로(숫자 = 숫자 · 글 = 글자)
   ⭐ 글자 칸은 늘 글자다(inlineStr + 서식 @) — 앞자리 0 · 긴 번호 · 10-24 · 1E5 가 바뀌지 않는다 · UTF-8 이라 é · ç · 한글이 깨지지 않는다
   ⭐ 엑셀 한 시트는 1,048,576 줄 — 넘으면 자르지 않고 「이름 (2)」 시트로 잇는다
   ⚠️ 글자는 글자일 뿐 수식이 되지 않는다(= 로 시작해도) · 엑셀이 못 읽는 제어 글자는 뺀다 */
(function(){
  const MAX_ROWS = 1048576, MAX_TEXT = 32767, CHUNK = 2000;
  const enc = new TextEncoder();
  const x0 = v => String(v).slice(0, MAX_TEXT).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/g, "").replace(/(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "$1")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  let memo = new Map();                                // 손님 · 제품 이름은 줄마다 되풀이된다 — 바꾼 글을 기억한다(xl v2)
  const x = v => { let r = memo.get(v); if(r === undefined){ r = x0(v); if(memo.size > 200000) memo = new Map(); memo.set(v, r); } return r; };
  const col = i => { let s = ""; for(i++; i > 0; i = Math.floor((i - 1) / 26)) s = String.fromCharCode(65 + (i - 1) % 26) + s; return s; };
  /* 서식 번호 = styles.xml 의 cellXfs 차례 */
  const ST = { gen: 0, head: 1, text: 2, int: 3, dec: 4, pct: 5, title: 6, wrap: 7, date: 8, price: 9 };
  const STYLES = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
    + '<numFmts count="3"><numFmt numFmtId="164" formatCode="0.0%"/><numFmt numFmtId="165" formatCode="yyyy\\-mm\\-dd"/><numFmt numFmtId="166" formatCode="#,##0.00##"/></numFmts>'
    + '<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font></fonts>'
    + '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE9EDF5"/><bgColor indexed="64"/></patternFill></fill></fills>'
    + '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
    + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="10">'
    + '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
    + '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>'
    + '<xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
    + '<xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
    + '<xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
    + '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
    + '<xf numFmtId="49" fontId="2" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>'
    + '<xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>'
    + '<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
    + '<xf numFmtId="166" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
    + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  const tcell = (r, v, s) => `<c r="${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
  function cell(ref, v, type){
    if(v === null || v === undefined || v === "") return "";
    if(type === "bool") return tcell(ref, v === true ? "Yes" : v === false ? "No" : v, ST.text);
    if(type === "date" && /^\d{4}-\d\d-\d\d$/.test(v)){ const n = Date.UTC(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8)) / 864e5 + 25569; if(n > 60) return `<c r="${ref}" s="${ST.date}"><v>${n}</v></c>`; }
    if(type === "int" || type === "qty" || type === "money" || type === "price" || type === "pct" || type === "auto"){
      const n = typeof v === "number" ? v : NaN;      // 글자로 온 숫자는 글자로 둔다(짐작하지 않는다)
      if(!Number.isFinite(n)) return tcell(ref, v, ST.text);
      if(type === "pct") return `<c r="${ref}" s="${ST.pct}"><v>${Number((n / 100).toFixed(8))}</v></c>`;
      if(type === "price") return `<c r="${ref}" s="${ST.price}"><v>${n}</v></c>`;
      return `<c r="${ref}" s="${type === "money" || !Number.isInteger(n) ? ST.dec : ST.int}"><v>${n}</v></c>`;
    }
    return tcell(ref, v, type === "title" ? ST.title : type === "wrap" ? ST.wrap : ST.text);
  }
  function* sheetXml(sh, from, to){
    const at = Array.isArray(sh.rows) ? i => sh.rows[i] : sh.rows.at, n = sh.cols.length, L = sh.cols.map((_, i) => col(i)), head = sh.head !== false, last = to - from + (head ? 1 : 0);
    yield '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
      + `<dimension ref="A1:${L[n - 1]}${Math.max(last, 1)}"/>`
      + '<sheetViews><sheetView workbookViewId="0"' + (head ? '><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A2" sqref="A2"/></sheetView>' : ' showGridLines="0"/>') + '</sheetViews>'
      + "<cols>" + sh.cols.map((c, i) => `<col min="${i + 1}" max="${i + 1}" width="${c.width || 14}" customWidth="1"/>`).join("") + "</cols><sheetData>"
      + (head ? '<row r="1" ht="32" customHeight="1">' + sh.cols.map((c, i) => tcell(L[i] + "1", c.title, ST.head)).join("") + "</row>" : "");
    for(let a = from; a < to; a += CHUNK){
      let s = "";
      for(let i = a; i < Math.min(to, a + CHUNK); i++){
        const r = i - from + (head ? 2 : 1), row = at(i);
        s += `<row r="${r}">`;
        for(let c = 0; c < n; c++){ const v = row[c]; s += v && typeof v === "object" ? cell(L[c] + r, v.v, v.t) : cell(L[c] + r, v, sh.cols[c].type); }
        s += "</row>";
      }
      yield s;
    }
    const texts = sh.cols.map((c, i) => i).filter(i => !["int", "qty", "money", "price", "pct", "date"].includes(sh.cols[i].type));
    yield "</sheetData>" + (head && to > from ? `<autoFilter ref="A1:${L[n - 1]}${last}"/>` : "")
      + '<pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup orientation="landscape" fitToHeight="0"/>'
      + (texts.length && last > 0 ? `<ignoredErrors><ignoredError sqref="${texts.map(i => `${L[i]}1:${L[i]}${last}`).join(" ")}" numberStoredAsText="1"/></ignoredErrors>` : "") + "</worksheet>";
  }
  /* ── zip(만드는 데 필요한 만큼만) ── */
  const CRC = (() => { const t = new Uint32Array(256); for(let i = 0; i < 256; i++){ let c = i; for(let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; } return t; })();
  const breathe = () => new Promise(r => setTimeout(r, 0));     // 큰 파일을 만드는 동안 화면이 얼지 않게
  async function pack(parts){            // 글 조각들 → { crc, size, body: [Uint8Array], method }
    let crc = 0xFFFFFFFF, size = 0, k = 0;
    const eat = b => { for(let i = 0; i < b.length; i++) crc = CRC[(crc ^ b[i]) & 255] ^ (crc >>> 8); size += b.length; };
    if(typeof CompressionStream === "function"){
      let cs = null; try { cs = new CompressionStream("deflate-raw"); } catch { /* 옛 브라우저 — 아래의 안 줄인 꼴로 */ }
      if(cs){
        const out = [], rd = cs.readable.getReader(), wr = cs.writable.getWriter();
        const reading = (async () => { for(;;){ const { done, value } = await rd.read(); if(done) return; out.push(value); } })();
        reading.catch(() => {});
        for(const p of parts){ const b = enc.encode(p); eat(b); await wr.write(b); if(++k % 5 === 0) await breathe(); }
        await wr.close(); await reading;
        return { crc: (crc ^ 0xFFFFFFFF) >>> 0, size, body: out, method: 8 };
      }
    }
    const out = [];
    for(const p of parts){ const b = enc.encode(p); eat(b); out.push(b); if(++k % 5 === 0) await breathe(); }
    return { crc: (crc ^ 0xFFFFFFFF) >>> 0, size, body: out, method: 0 };
  }
  async function zip(files){
    const d = new Date(), time = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, date = (d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate();
    const out = [], cen = []; let off = 0;
    for(const f of files){
      const nm = enc.encode(f.name), p = await pack(f.parts), clen = p.body.reduce((s, b) => s + b.length, 0);
      if(p.size > 0xFFFFFFF0 || off + clen > 0xFFFFFFF0) throw new Error("The file would be too large for Excel — pick fewer columns or a shorter period");
      const h = (sig, extra) => { const b = new Uint8Array((sig === 0x04034b50 ? 30 : 46) + nm.length), v = new DataView(b.buffer); let o = 0;
        const w2 = n => { v.setUint16(o, n, true); o += 2; }, w4 = n => { v.setUint32(o, n >>> 0, true); o += 4; };
        w4(sig); if(extra) w2(20); w2(20); w2(0x0800); w2(p.method); w2(time); w2(date); w4(p.crc); w4(clen); w4(p.size); w2(nm.length); w2(0);
        if(extra){ w2(0); w2(0); w2(0); w4(0); w4(off); }
        b.set(nm, o); return b; };
      const lh = h(0x04034b50, false); cen.push(h(0x02014b50, true));
      out.push(lh, ...p.body); off += lh.length + clen;
    }
    const clen = cen.reduce((s, b) => s + b.length, 0), e = new Uint8Array(22), v = new DataView(e.buffer);
    v.setUint32(0, 0x06054b50, true); v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, clen, true); v.setUint32(16, off, true);
    return new Blob([...out, ...cen, e], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }
  window.imsXlsx = async function(sheets, opt){
    const max = opt && opt.maxRows || MAX_ROWS, list = [], used = new Set();     // maxRows 는 시험용
    const nameOf = s => { const base = String(s).replace(/[\[\]:*?\/\\]/g, " ").replace(/^'+|'+$/g, "").trim() || "Sheet"; let n = base.slice(0, 31), k = 1;
      while(used.has(n.toLowerCase())){ const t = ` (${++k})`; n = base.slice(0, 31 - t.length) + t; } used.add(n.toLowerCase()); return n; };
    for(const sh of sheets){
      const room = max - (sh.head === false ? 0 : 1); let a = 0;
      do { const b = Math.min(sh.rows.length, a + room); list.push({ sh, a, b, name: nameOf(sh.name) }); a = b; } while(a < sh.rows.length);
    }
    const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', RT = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
    return zip([
      { name: "[Content_Types].xml", parts: [H + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
        + list.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("") + "</Types>"] },
      { name: "_rels/.rels", parts: [H + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RT}/officeDocument" Target="xl/workbook.xml"/></Relationships>`] },
      { name: "xl/workbook.xml", parts: [H + `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${RT}"><sheets>` + list.map((s, i) => `<sheet name="${x(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("") + "</sheets></workbook>"] },
      { name: "xl/_rels/workbook.xml.rels", parts: [H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + list.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${RT}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("") + `<Relationship Id="rId${list.length + 1}" Type="${RT}/styles" Target="styles.xml"/></Relationships>`] },
      { name: "xl/styles.xml", parts: [STYLES] },
      ...list.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, parts: sheetXml(s.sh, s.a, s.b) }))
    ]);
  };
  window.imsXlsxSave = function(blob, name){
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  };
})();
