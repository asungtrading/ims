/* Asung IMS — 오더의 구글 챗 (fu-3c · 2027-01-01 · 대화 Claude · 판정 2313 · 2317 · 2326)
   ─────────────────────────────────────────────
   쓰는 곳: so.html(Google Chat 카드) · manager-list.html(Order follow-up 의 「Read chat」)
   부르는 순서: supabase-js → ims-config.js → ims-ui.js → ims-auth.js → ims-chat.js (esc 를 쓴다)
   ⭐ 어느 글이 이 오더의 이야기인가(about_this) · 누가 썼나(by · side) · 읽고 있나(reading)는 DB fu_chat_for_order 하나가 정한다 — 화면이 다시 정하지 마라
   ⚠️ reading false 면 「챗에 글이 없다」 가 아니라 「지금 못 읽고 있다」 로 적는다
   ⚠️ 챗 글 · 이름 · 카드 제목은 바깥에서 온 글이다 — 늘 esc · 주소는 https://chat.google.com/ 으로 시작할 때만 건다
   ⚠️ IMS 는 다섯 방에서 오더 번호가 적힌 글타래만 본다 — 안 보인다고 챗에서 말이 없었다는 뜻이 아니다

   담은 것
     imsChat.load(sb, soId)      → {ok:true, …fu_chat_for_order 의 답} | {ok:false, err}
     imsChat.html(d, {all})      글타래들의 HTML(처음 3 개 · all 이면 전부) — data-chat-all 단추는 부르는 쪽이 건다
     imsChat.last(chat)          한 줄: “글” — 누가 · 때 · 방(fu_list 의 chat · fu_chat_for_order 의 chat 이 같은 꼴)
     imsChat.state(d)            못 읽고 있으면 그 글 · 읽고 있으면 ""
     imsChat.when(v) · imsChat.link(url, 글)
*/
(function(){
  const E = (v) => window.esc(v === null || v === undefined ? "" : String(v));
  const css = document.createElement("style");
  css.textContent = `
  .icth{border-top:1px solid var(--line);padding:10px 14px}
  .icth:first-child{border-top:0}
  .icth .hd{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;font-size:12.5px;margin-bottom:4px}
  .icth .hd b{font-size:13px}
  .icth .hd .sp{flex:1}
  .icm{padding:4px 0 4px 10px;border-left:3px solid var(--line);margin:5px 0;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
  .icm.re{margin-left:18px}
  .icm.oth{opacity:.62}
  .icm .by{font-size:12px;color:var(--muted)}
  .icm .by b{color:var(--ink)}
  .icm .tx{white-space:pre-wrap}
  .icm .no{font-size:11.5px;color:var(--muted)}
  .icnote{font-size:12px;color:var(--muted);padding:8px 14px}
  .icnote.stop{color:var(--warn)}`;
  document.head.appendChild(css);

  const when = (v) => {                                                                    // 해가 다르면 해까지 — 지난해 12 월 글이 흔하다
    if(!v) return "";
    const o = { timeZone: "America/Toronto", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }, d = new Date(v);
    const y = (x) => x.toLocaleDateString("en-CA", { timeZone: "America/Toronto", year: "numeric" });
    if(y(d) !== y(new Date())) o.year = "numeric";
    return d.toLocaleString("en-CA", o);
  };
  const link = (url, text, title) => /^https:\/\/chat\.google\.com\//.test(url || "")
    ? `<a class="lnk" target="_blank" rel="noopener" href="${E(url)}"${title ? ` title="${E(title)}"` : ""}>${text}</a>` : text;
  const who = (m) => m.side === "bot" ? `${m.by || "Chat"} app` : (m.by || "Unknown");
  const last = (c) => {
    const l = c && c.last; if(!l) return "";
    const only = /^(?:(?:SO|AO|AS)\s*[-–]?\s*\d{3,6}[a-z]{0,2}[\s,.&+\/]*(?:and\s+)?)+$/i.test(l.line || "");   // 입금 카드에 번호만 적은 답글 — 글보다 그 사실이 뜻이 있다
    return `${only ? "Order number noted" : l.line ? `“${E(l.line)}”` : '<span class="dim">(no text)</span>'} <span class="dim">— ${E(who(l))} · ${E(when(l.at))} · ${E(l.room)}</span>`;
  };
  const state = (d) => d.reading ? "" : d.chat_last_read ? `IMS is not reading Google Chat right now (last read ${E(when(d.chat_last_read))}). Newer messages are not here.` : "IMS is not reading Google Chat right now. Look in the chat space.";

  function msg(m){
    const n = Number(m.attachments) || 0, txt = m.text || "";
    let body;
    if(m.deleted_at) body = '<span class="no">Deleted in Chat</span>';
    else body = (m.card_title ? `<div><b>${E(m.card_title)}</b></div>` : "") + (txt ? `<div class="tx">${E(txt)}</div>` : "")
      + (txt.length >= 1000 ? '<div class="no">The rest is in Chat.</div>' : "")
      + (n ? `<div class="no">${n} attachment${n === 1 ? "" : "s"} — open in Chat to see ${n === 1 ? "it" : "them"}</div>` : "")
      || '<span class="no">(no text)</span>';
    const nf = (!m.deleted_at && m.not_found) || [];
    return `<div class="icm${m.is_reply ? " re" : ""}${m.about_this ? "" : " oth"}"${m.about_this ? "" : ' title="This message is about another order"'}>
      <div class="by"><b>${E(who(m))}</b> · ${link(m.url, E(when(m.at)), "Open this message in Google Chat")}${m.edited_at && !m.deleted_at ? " · edited" : ""}</div>${body}
      ${nf.length ? `<div class="no">Number not in IMS: ${E(nf.join(", "))}</div>` : ""}</div>`;
  }
  function thread(t){
    const fam = t.family_of || [];
    return `<div class="icth"><div class="hd"><b>${E(t.room && t.room.name)}</b>
        ${t.guess ? '<span class="chip warn" title="IMS worked this out from a nearby number — check that it is about this order">Guessed</span>' : ""}
        ${fam.length ? `<span class="dim">about ${E(fam.join(", "))}</span>` : ""}<span class="sp"></span>${/^https:/.test(t.url || "") ? link(t.url, "Open in Google Chat") : ""}</div>
      ${t.msgs_more ? `<div class="no" style="font-size:11.5px;color:var(--muted)">The last ${(t.msgs || []).length} of ${E(t.n)} messages</div>` : ""}
      ${(t.msgs || []).map(msg).join("")}</div>`;
  }
  function html(d, o){
    const th = d.threads || [], fam = d.family || [], all = o && o.all, show = all ? th : th.slice(0, 3), st = state(d), left = th.length - show.length;
    return (st ? `<div class="icnote stop">${st}</div>` : "")
      + (th.length ? show.map(thread).join("") : '<div class="icnote">No chat about this order in the five work spaces.</div>')
      + (left > 0 ? `<div class="icnote"><button class="pobtn" data-chat-all>Show ${left} more conversation${left === 1 ? "" : "s"}</button></div>` : "")
      + (all && d.threads_more ? `<div class="icnote">The latest ${th.length} of ${E(d.threads_total)} conversations.</div>` : "")
      + (fam.length ? `<details><summary class="icnote" style="cursor:pointer">Conversations about its split orders (${E(d.family_total)})</summary>${fam.map(thread).join("")}</details>` : "")
      + '<div class="icnote">IMS only reads the work spaces, and only conversations that name an order, invoice or web order number. To answer, open it in Google Chat.</div>';
  }
  async function load(sb, soId){
    const { data, error } = await sb.rpc("fu_chat_for_order", { p_so_id: soId });
    if(error) return { ok: false, err: error.message || "could not read" };
    return data && data.ok ? data : { ok: false, err: (data && data.text) || "could not read" };
  }
  window.imsChat = { load, html, last, state, when, link, BUILD: "2027-01-01 · chat v1" };
})();
