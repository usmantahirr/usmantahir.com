import Image from "next/image";
import Link from "next/link";
import { BraviloFilm } from "./BraviloFilm";
import usman from "@/assets/og-portrait-square.jpg";
import counting from "@/assets/counting-records.webp";
import { getPosts, formatDate } from "@/lib/writing";
import { CaseLink } from "./CaseRow";
import styles from "./HomeSections.module.css";

export function Bravilo() {
  return (
    <section className={`section band ${styles.chapter}`} id="bravilo">
      <div className={`wrap ${styles.pair}`}>
        <div data-enter="text">
          <p className={styles.label}>What I’m building · Bravilo</p>
          <h2 className="disp">The half hour before the gym</h2>
          <p>
            I used to spend half an hour sending a chatbot screenshots of my
            last workout and copying the next one into my notes. Some days,
            that was enough to talk me out of going.
          </p>
          <p>
            So I built Bravilo. Tell it where you train and how much time you
            have. You can try your first workout right in the browser.
          </p>
          <a className="tlink" href="https://bravilo.app/first-week">
            Try your first week <span aria-hidden="true">↗</span>
          </a>
        </div>
        <BraviloFilm />
      </div>
    </section>
  );
}

const questions = [
  {
    product: "Mustaa",
    question: "What happens to the days you don’t use?",
    answer: "At Mustaa, the company I co-founded, buying a share of a yacht gave you time on the water. We made those days tradable. As CTO, I built the booking system that kept two people from claiming the same day.",
  },
  {
    product: "Fidamy",
    question: "Which steps can a customer skip?",
    answer: "At Fidamy, I was the only developer. I worked with the team to figure out what customers understood and what our insurance licence required. The checkout went from six steps to four. I took it from the first designs through testing and release with retail partners.",
  },
  {
    product: "Bravilo",
    question: "What if the machine is free, but you’d rather be somewhere else?",
    answer: "In Bravilo you can tap “Somewhere quieter”. The app looks for an exercise that works the same muscles in another part of the gym. That one choice changes which alternatives come up first.",
  },
];

export function HowIWork() {
  return (
    <section className={`section ${styles.chapter}`} id="approach">
      <div className={`wrap ${styles.split}`}>
        <div data-enter="text">
          <p className={styles.label}>How I work</p>
          <h2 className="disp">
            I have a habit of turning questions into{" "}
            <span className="hili reveal">products.</span>
          </h2>
        </div>
        <div className={styles.questions}>
          {questions.map(({ product, question, answer }) => (
            <div key={product} data-enter="text">
              <h3>
                {product === "Bravilo" ? (
                  <a href="https://bravilo.app/">{question} <span aria-hidden="true">↗</span></a>
                ) : (
                  <CaseLink name={product}>{question} <span aria-hidden="true">↗</span></CaseLink>
                )}
              </h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Notebook() {
  const posts = getPosts().filter((post) => !post.draft);
  const feature = posts.find((post) => post.slug === "one-founder-ai-team");
  const others = posts.filter((post) => post !== feature).slice(0, 2);
  return (
    <section className={`section band ${styles.chapter}`} id="writing">
      <div className="wrap">
        <div className={styles.pair}>
          <div data-enter="text">
            <p className={styles.label}>Writing</p>
            <h2 className="disp">I was the only developer. Who else was using my test database?</h2>
            <p>
              Two of my Claude sessions were running tests at the same time. One
              was counting records while the other was deleting them. I’d managed
              to give myself a coordination problem on a team of one.
            </p>
            <p>
              On my laptop, those tests now take turns. On the build servers,
              they run in parallel because each machine gets its own database.
            </p>
            <p>
              I’ve split the work on Bravilo across fifteen Claude roles. Seven
              are part of my daily routine. I bring in the others for specific
              questions. I decide what we build and what ships.
            </p>
          </div>
          {feature && (
            <Link href={`/writing/${feature.slug}`} data-enter="media" className={styles.feature}>
              <Image src={counting} className={styles.scene} alt="" sizes="(max-width: 820px) 90vw, 42vw" />
              <span>{feature.title}</span><span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>
        <div className={styles.notebook} data-enter="text">
          <h3>More from my notebook</h3>
          {others.map((post) => (
            <Link key={post.slug} href={`/writing/${post.slug}`}>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.title}</span><span aria-hidden="true">↗</span>
            </Link>
          ))}
          <Link className="tlink" href="/writing">All writing <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className={`section ${styles.chapter}`} id="about">
      <div className={`wrap ${styles.split}`} id="teams">
        <Image data-enter="media" className={styles.portrait} src={usman} alt="Usman Tahir" sizes="(max-width: 820px) 45vw, 26vw" />
        <div data-enter="text">
          <p className={styles.label}>About</p>
          <h2 className="disp">I’m Usman.</h2>
          <p>
            At Droobi Health, I was the only engineer in Doha. I could sit
            down with the clinicians who’d use our software, bring their
            questions back to the ten-person team I led, and work on the
            web app myself.
          </p>
          <p>
            When I co-founded Mustaa, we had to decide what owning a quarter
            of a yacht actually meant. We settled on days you could use or
            trade. I built the booking system that made that promise work.
          </p>
          <p>
            After more than a decade in engineering, I still want both parts
            of the job. I want to be in the room when we decide what to build,
            and in the code when we find out what we missed.
          </p>
          <p>I live in Amsterdam with Mona and Leela. You’ve already met them.</p>
          <div className="studio-actions">
            <a className="tlink" href="#career">Experience <span aria-hidden="true">↓</span></a>
            <a className="tlink" href="/usman-tahir-cv.pdf" download="Usman-Tahir-CV.pdf">
              Download my CV <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const technical = [
  ["Web and mobile", "React, Next.js, React Native"],
  ["Backend and data", "Node.js, NestJS, PostgreSQL, MongoDB, DynamoDB, Redis"],
  ["Infrastructure", "AWS Lambda, Step Functions, SQS, Docker, CI/CD"],
  ["Payments and identity", "iDEAL, SEPA direct debit, Cognito, two-factor authentication"],
  ["Engineering leadership", "Architecture reviews, hiring, mentoring and delivery across teams"],
] as const;

const applied = [
  {
    title: "Building AI features",
    text: "I integrated ElevenLabs and Meshy into CreateStudio, from the desktop editor through both backend APIs. Creators could generate voiceovers, transcribe speech and make 3D characters.",
  },
  {
    title: "Engineering and QA",
    text: "I define what a change should do and what must keep working. One Claude session implements it, another reviews the code, and a third tests the feature as a user. I decide what ships.",
    slug: "one-founder-ai-team",
  },
  {
    title: "Research and fact-checking",
    text: "I sampled 40 claims my AI fact-checker had rejected. A second check, blind to the first, disagreed on 13. I read the sources myself and overturned five verdicts.",
    slug: "checking-the-fact-checker",
  },
  {
    title: "Video production",
    text: "For one four-second shot, I mapped out the camera move in Blender and gave three video models the same brief. I watch the edit on mute first. If the action is unclear, the voiceover can hide it.",
  },
];

const offers = [
  ["Joining a team", "I’m interested in senior engineering roles where I can own a product area, work alongside design and product, and keep writing code."],
  ["Starting something", "If you’re working out what to build first, I can help you choose a first version small enough to put in front of customers and build it with you."],
  ["Taking a second look", "If your team is weighing a rewrite or a change in direction, I can work through the decision with your engineers and CTO. I’m also open to leading engineering part-time."],
] as const;

function ExperienceList({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <dl className={styles.experience} data-enter="text">
      {rows.map(([area, experience]) => (
        <div key={area}>
          <dt>{area}</dt>
          <dd>{experience}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Skills() {
  return (
    <section className={`section band ${styles.chapter}`} id="skills">
      <div className="wrap">
        <div className={styles.split}>
          <div data-enter="text">
            <p className={styles.label}>Engineering</p>
            <h2 className="disp">What I work with</h2>
            <p>
              I spend most of my time in TypeScript. I’m particularly interested
              in what the system remembers when someone closes a checkout halfway
              through, and what happens when two people try to book the same day.
            </p>
          </div>
          <ExperienceList rows={technical} />
        </div>
        <section className={styles.ai} id="applied-ai">
          <div className={styles.split}>
            <div data-enter="text">
              <p className={styles.label}>Applied AI</p>
              <h2 className="disp">Where I draw the line <span className="hili reveal">with AI</span></h2>
              <p>
                “There is no barbell at my gym.” My AI coach quoted
                “barbell at my gym” as evidence that one was available.
                It had dropped one word and reversed the meaning.
              </p>
              <p>
                I let the model interpret messages and keep the decisions in
                code. I can test for conflicting rules and trace each reply
                back to the rule that fired. That’s how I knew where to look
                for this bug. The right rule had acted on the wrong fact.
              </p>
              <Link className="tlink" href="/writing/rules-as-regions">
                How I test the rules <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className={styles.questions}>
              {applied.map(({ title, text, slug }) => (
                <div key={title} data-enter="text">
                  <h3>
                    {slug ? (
                      <Link href={`/writing/${slug}`}>
                        {title} <span aria-hidden="true">↗</span>
                      </Link>
                    ) : title}
                  </h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export function WorkingTogether() {
  return (
    <section className={`section ${styles.chapter}`} id="together">
      <div className="wrap">
        <h2 className="disp" data-enter="text">Where I can <span className="hili reveal">help</span></h2>
        <div className={styles.offers}>
          {offers.map(([title, detail]) => (
            <div key={title} data-enter="text">
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
