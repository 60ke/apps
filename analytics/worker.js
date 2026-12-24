const web = "https://60ke.github.io";
const products =
  "apps hanmeimei openbridge shima bilibili pasto netspeed closeall rightenhance req".split(
    " ",
  );
const actions = {
  web: "view theme lang prev next all extensions desktop search github details store releases site privacy about close source download",
  popup:
    "view book settings translate read pause stop accountLink service target readMode",
  settings:
    "view book settings shortcut floating auto voice read enVoice zhVoice rate service login cancelAuth logout test cancelTest clearTest csv json git ghConnect pushWords pullWords pushConfig pullConfig backup search restore remove play",
  page: "dock dismiss hide lookup translate restore favorite play copy close pronounce select",
};
export default {
  async fetch(req, env) {
    const url = new URL(req.url),
      origin = req.headers.get("Origin") || "";
    if (url.pathname === "/dashboard") {
      if (
        !env.PASSWORD ||
        req.headers.get("Authorization") !==
          "Basic " + btoa("60ke:" + env.PASSWORD)
      )
        return new Response("Sign in", {
          status: 401,
          headers: { "WWW-Authenticate": 'Basic realm="60ke Apps"' },
        });
      const days = [1, 7, 30].includes(+url.searchParams.get("days"))
        ? +url.searchParams.get("days")
        : 7;
      const { results } = await env.DB.prepare(
        "SELECT surface,app,action,sum(total) n FROM counts WHERE day>=date('now','+8 hours',?) GROUP BY surface,app,action ORDER BY n DESC",
      )
        .bind("-" + (days - 1) + " days")
        .all();
      return new Response(
        '<meta charset=utf-8><meta name=viewport content="width=device-width"><title>60ke Apps · 统计</title><style>body{font:16px system-ui;max-width:850px;margin:6vh auto;padding:15px}table{margin-top:24px;width:100%;text-align:left;border-collapse:collapse}td,th{padding:10px;border-bottom:1px solid #ddd}</style><h1>60ke Apps · 近 ' +
          days +
          ' 天</h1><a href="?days=1">今天</a> · <a href="?days=7">近 7 天</a> · <a href="?days=30">近 30 天</a><p>北京时间 · daily_unique 为每日独立访客数之和</p><table><tr><th>界面</th><th>产品</th><th>操作</th><th>次数</th></tr>' +
          results
            .map(
              (r) =>
                "<tr>" +
                [r.surface, r.app, r.action, r.n]
                  .map((x) => "<td>" + x + "</td>")
                  .join("") +
                "</tr>",
            )
            .join("") +
          "</table>",
        {
          headers: {
            "Content-Type": "text/html;charset=utf-8",
            "Cache-Control": "no-store",
            "Content-Security-Policy":
              "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
          },
        },
      );
    }
    if (url.pathname != "/event" || req.method !== "POST")
      return new Response(null, { status: 404 });
    if (
      !req.headers.get("content-type")?.startsWith("text/plain") ||
      Number(req.headers.get("content-length") || 999) > 120
    )
      return new Response(null, { status: 400 });
    const [surface, app, action, visitor, extra] = (await req.text()).split(
      "|",
    );
    const ext = ["mamepoieahdjklmffpofhdlccifmdcmj", env.STORE_ID]
      .filter(Boolean)
      .some((id) => origin === "chrome-extension://" + id);
    if (
      extra !== undefined ||
      !Object.hasOwn(actions, surface) ||
      !actions[surface].split(" ").includes(action) ||
      !products.includes(app) ||
      (surface === "web" ? origin !== web : !ext || app !== "hanmeimei") ||
      (visitor !== "" &&
        !(
          surface === "web" &&
          action === "view" &&
          app === "apps" &&
          /^[a-f0-9-]{36}$/.test(visitor)
        ))
    )
      return new Response(null, { status: 403 });
    const day = new Date(Date.now() + 28800000).toISOString().slice(0, 10);
    const batch = [
      env.DB.prepare(
        "INSERT INTO counts VALUES(?,?,?,?,1) ON CONFLICT DO UPDATE SET total=total+1",
      ).bind(day, surface, app, action),
    ];
    if (visitor)
      batch.push(
        env.DB.prepare("DELETE FROM seen WHERE day<?").bind(day),
        env.DB.prepare("INSERT OR IGNORE INTO seen VALUES(?,?)").bind(
          day,
          visitor,
        ),
      );
    await env.DB.batch(batch);
    return new Response(null, {
      status: 204,
      headers: { "Access-Control-Allow-Origin": origin },
    });
  },
};
