type Checkin = {
  title: string;
  url: string;
  rating: string;
  date: string;
};

const feedUrl = "https://untappd.com/rss/brewery/532097";

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

function readTag(xml: string, tag: string) {
  const match = xml.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? decodeXml(match[1]) : "";
}

async function getRecentCheckins(): Promise<Checkin[]> {
  try {
    const response = await fetch(feedUrl, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      next: { revalidate: 900 },
    });
    if (!response.ok) return [];

    const xml = await response.text();
    return Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi))
      .slice(0, 4)
      .map(([, item]) => {
        const description = readTag(item, "description");
        const date = new Date(readTag(item, "pubDate"));
        return {
          title: readTag(item, "title"),
          url: readTag(item, "link"),
          rating: description.match(/\(([^()]*(?:Stars?|Rating)[^()]*)\)/i)?.[1] ?? "",
          date: Number.isNaN(date.getTime())
            ? ""
            : new Intl.DateTimeFormat("nl-NL", { dateStyle: "medium" }).format(date),
        };
      })
      .filter((checkin) => checkin.title && checkin.url.startsWith("https://untappd.com/"));
  } catch {
    return [];
  }
}

export async function UntappdCheckins() {
  const checkins = await getRecentCheckins();

  return (
    <section className="section untappd-checkins" aria-labelledby="untappd-checkins-title">
      <div className="section-heading">
        <p className="eyebrow eyebrow--orange">Vers van Untappd</p>
        <h2 id="untappd-checkins-title">Onze bieren, door jullie geproefd.</h2>
        <p className="section-intro">Recente openbare check-ins van bierliefhebbers.</p>
      </div>
      {checkins.length ? (
        <div className="untappd-checkins__grid">
          {checkins.map((checkin) => (
            <article className="untappd-checkin" key={checkin.url}>
              <a href={checkin.url} target="_blank" rel="noreferrer">
                <span>{checkin.title}</span>
                <span className="untappd-checkin__meta">
                  {checkin.rating && <span>{checkin.rating}</span>}
                  {checkin.date && <time>{checkin.date}</time>}
                </span>
              </a>
            </article>
          ))}
        </div>
      ) : (
        <p className="untappd-checkins__empty">Bekijk de nieuwste check-ins op Untappd.</p>
      )}
      <a className="text-link" href="https://untappd.com/OnsHeiseTrots" target="_blank" rel="noreferrer">
        Bekijk alle check-ins op Untappd <span>↗</span>
      </a>
      <p className="untappd-checkins__credit">Check-ins via Untappd</p>
    </section>
  );
}
