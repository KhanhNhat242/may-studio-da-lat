import { reviews } from "@/lib/reviews";
import { keep } from "@/lib/text";

export function Reviews() {
  if (reviews.length === 0) return null;

  return (
    <section id="danh-gia" className="section">
      <div className="wrap">
        <h2 className="section-title">{keep("Lời nhắn từ các cặp đôi")}</h2>
        <ul className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.sourceUrl}>
              <blockquote className="font-serif text-2xl leading-snug">
                {keep(review.text)}
              </blockquote>
              <p className="mt-4 font-semibold">{review.author}</p>
              <a
                href={review.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Xem trên {review.sourceName}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
