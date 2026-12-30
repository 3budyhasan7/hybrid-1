import { getLocale, getTranslations } from "next-intl/server";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  const home = (await getLocale()) === "ar" ? "/ar" : "/";
  return (
    <main className="band dark" style={{minHeight:"100svh", display:"flex", alignItems:"center"}}>
      <div className="wrap">
        <img src="/img/logo.svg" style={{width:"150px"}} alt="Hybrid One" />
        <h1 className="disp h-xl" style={{margin:"40px 0 20px"}}>404</h1>
        <p className="lead" style={{marginBottom:"32px"}}>{t("text")}</p>
        <a className="btn w" href={home}>{t("home")} <span className="arrow" /></a>
      </div>
    </main>
  );
}
