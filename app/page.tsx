import Link from "next/link";
import Button from "./components/button";

export default function Home() {
  return (
    <>
      <section>
        <div className="relative mx-auto max-w-3xl text-center">
          <h1 className="bg-gradient-to-br from-text-primary to-text-secondary bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl">
            No more, movie name? <br /> music name?
            <br /> meme name?
            <br /> anime name?
          </h1>
          <p className="mt-12 text-lg font-medium text-zinc-400 md:text-xl">
            🔍 **Found something cool?** We’ve got the deets. 🎥 Movies? 🎶
            Music? 😂 Memes? ✨ Anime? <br />
            We’ll name it faster than you can say, &quot;Wait, what&apos;s
            that?&quot;
            <br />
            <br />
            Your go-to tool for ID&apos;ing anything from Instagram reels to
            random URLs.
            <br />
            <span className="text-primary font-bold">
              Instant. Effortless. Vibe-checked. ✅
            </span>
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-y-8">
            <div>
              <a href="mailto:om@sochil.io">
                <Button>Join the waitlist</Button>
              </a>
            </div>
            <div className="group">
              <Link className="flex flex-col items-center gap-1" href="/#intro">
                <p className="text-sm/6 text-zinc-400 duration-300 group-hover:text-zinc-100">
                  Learn more
                </p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-zinc-400 duration-300 group-hover:translate-y-1.5 group-hover:text-zinc-100"
                >
                  <path d="M12 5v14"></path>
                  <path d="m19 12-7 7-7-7"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="grid grid-cols-2 mt-24" id="intro">
        <div className="pr-8 text-4xl/[1.07] font-bold tracking-tight md:pr-16 md:text-5xl/[1.07]">
          <span className="bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent">
            A Movie? 🎬
          </span>
        </div>
        <div className="col-span-1">
          <p className="text-lg text-zinc-400 md:text-xl">
            Saw a movie clip? We’ll find it and give you all the deets!
          </p>

          <ul className="list-disc pl-5 text-zinc-400 md:text-xl mt-4">
            <li>
              <strong>Details</strong>
            </li>
            <li>
              <strong>Where to Watch</strong>
            </li>
            <li>
              <strong>Ratings</strong>
            </li>
            <li>
              <strong>Actors</strong>
            </li>
            <li>
              <strong>Everything...</strong>
            </li>
          </ul>

          <p className="text-lg text-zinc-400 md:text-xl mt-4">
            All in one place, so you can spend less time searching and more time
            enjoying. Grab your popcorn, we’ve got you covered! 🍿🎥
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 mt-24" id="meme">
        <div className="pr-8 text-4xl/[1.07] font-bold tracking-tight md:pr-16 md:text-5xl/[1.07]">
          <span className="bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent">
            A Meme? 😆
          </span>
        </div>
        <div className="col-span-1">
          <p className="text-lg text-zinc-400 md:text-xl">
            Found a meme? We’ll decode it and give you all the laughs!
          </p>

          <ul className="list-disc pl-5 text-zinc-400 md:text-xl mt-4">
            <li>
              <strong>Origin</strong>
            </li>
            <li>
              <strong>Meaning</strong>
            </li>
            <li>
              <strong>Popularity</strong>
            </li>
            <li>
              <strong>Variations</strong>
            </li>
            <li>
              <strong>Everything...</strong>
            </li>
          </ul>

          <p className="text-lg text-zinc-400 md:text-xl mt-4">
            All in one place, so you can spend less time searching and more time
            laughing. Get ready to ROFL! 😂🤣
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 mt-24" id="music">
        <div className="pr-8 text-4xl/[1.07] font-bold tracking-tight md:pr-16 md:text-5xl/[1.07]">
          <span className="bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent">
            A Song? 🎶
          </span>
        </div>
        <div className="col-span-1">
          <p className="text-lg text-zinc-400 md:text-xl">
            Heard a tune? We’ll identify it and give you all the beats!
          </p>

          <ul className="list-disc pl-5 text-zinc-400 md:text-xl mt-4">
            <li>
              <strong>Title</strong>
            </li>
            <li>
              <strong>Artist</strong>
            </li>
            <li>
              <strong>Album</strong>
            </li>
            <li>
              <strong>Lyrics</strong>
            </li>
            <li>
              <strong>Everything...</strong>
            </li>
          </ul>

          <p className="text-lg text-zinc-400 md:text-xl mt-4">
            All in one place, so you can spend less time searching and more time
            jamming. Turn up the volume! 🎵🎧
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 mt-24" id="anime">
        <div className="pr-8 text-4xl/[1.07] font-bold tracking-tight md:pr-16 md:text-5xl/[1.07]">
          <span className="bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent">
            An Anime? ✨
          </span>
        </div>
        <div className="col-span-1">
          <p className="text-lg text-zinc-400 md:text-xl">
            Spotted an anime scene? We’ll track it and give you all the details!
          </p>

          <ul className="list-disc pl-5 text-zinc-400 md:text-xl mt-4">
            <li>
              <strong>Title</strong>
            </li>
            <li>
              <strong>Episodes</strong>
            </li>
            <li>
              <strong>Characters</strong>
            </li>
            <li>
              <strong>Plot</strong>
            </li>
            <li>
              <strong>Everything...</strong>
            </li>
          </ul>

          <p className="text-lg text-zinc-400 md:text-xl mt-4">
            All in one place, so you can spend less time searching and more time
            watching. Dive into the world of anime! 🌟📺
          </p>
        </div>
      </section>
    </>
  );
}
