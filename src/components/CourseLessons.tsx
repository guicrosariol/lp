import { COURSE_LESSONS } from '../config/product';

/** O que tem no curso: as aulas, da instalação ao vídeo publicado. */
export function CourseLessons() {
  return (
    <section id="aulas" className="py-20 sm:py-28">
      <div className="wrap">
        <div className="max-w-[760px]">
          <h2 className="font-display text-[46px] sm:text-[64px] lg:text-[80px] text-ink">
            {COURSE_LESSONS.length} aulas. Da instalação ao{' '}
            <span className="inline-block pencil-underline">vídeo publicado.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-soft max-w-[54ch]">
            Você não recebe um arquivo e se vira sozinho. O curso mostra cada passo na tela, na
            ordem em que você vai usar.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 md:gap-x-14 border-t border-ink/15">
          {COURSE_LESSONS.map((lesson) => (
            <li key={lesson.num} className="flex gap-5 py-6 border-b border-ink/15">
              <span className="font-timecode text-[13px] text-pencil pt-1.5 shrink-0">
                {lesson.num}
              </span>
              <div>
                <h3 className="font-display text-[26px] sm:text-[28px] text-ink">{lesson.title}</h3>
                <p className="mt-2 text-[16px] text-ink-soft leading-relaxed max-w-[44ch]">
                  {lesson.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
