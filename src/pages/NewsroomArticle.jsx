import { Link, useParams } from "react-router-dom";
import { RiArrowLeftLine, RiArrowRightLine } from "react-icons/ri";
import { featuredStory, stories, storyBodies } from "@/data/newsroom";
import NotFound from "./NotFound";
import "./AccessPages.css";

export default function NewsroomArticle() {
  const { slug } = useParams();
  const story = [featuredStory, ...stories].find((item) => item.id === slug);
  if (!story) return <NotFound />;
  const body = storyBodies[story.id] || [story.desc];
  const more = stories.filter((item) => item.id !== story.id).slice(0, 3);

  return (
    <main className="commons-access demo-page">
      <article className="access-wrap article-wrap">
        <Link className="access-text-link" to="/newsroom">
          <RiArrowLeftLine /> Back to newsroom
        </Link>
        <p className="access-kicker article-kicker">
          {story.tag} · {story.date} · {story.readTime}
        </p>
        <h1>{story.title}</h1>
        <p className="simple-lead">{story.desc}</p>
        {story.image && (
          <img className="article-image" src={story.image} alt="" />
        )}
        <div className="article-body">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <section className="article-more" aria-label="More stories">
          <h2>More from the newsroom</h2>
          <div className="simple-grid">
            {more.map((item) => (
              <Link key={item.id} className="simple-card" to={item.href}>
                <span>
                  {item.tag} · {item.date}
                </span>
                <strong>{item.title}</strong>
                <span className="simple-card-link">
                  Read story <RiArrowRightLine />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
