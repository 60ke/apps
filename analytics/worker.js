import { dashboard } from "./dashboard.js";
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
      return dashboard(env.DB, days);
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
