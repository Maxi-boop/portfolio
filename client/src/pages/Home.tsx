import ProjectPreview from "../components/ProjectPreview";
import styles from "./../assets/stylesheets/Home.module.css";
export default function Home() {
  return (
    <main className={styles.mainContainer}>
      <section className={styles.introduction}>
        <div id={styles.mainHero}>
          <h1 id={styles.mainHead}>
            <span>H</span>
            <span></span>
            <span>e</span>
            <span></span>
            <span>l</span>
            <span></span>
            <span>l</span>
            <span></span>
            <span>o</span>
            <span></span>
            <span>!</span>
          </h1>
        </div>

        <h2>I am...</h2>
        <ul>
          <li>A coder</li>
          <li>A "designer"</li>
          <li>A student</li>
          <li>A machinist</li>
          <li>A philomath</li>
        </ul>
      </section>
      <section className={styles.toolkit}>
        <h2>My Toolkit</h2>
        <ul>
          <li>
            <abbr>HTML</abbr>
          </li>
          <li>
            <abbr>CSS</abbr> & <abbr>SASS</abbr>
          </li>
          <li>
            <abbr>JS</abbr> & <abbr>TS</abbr>
          </li>
          <li>
            React.<abbr>JS</abbr>
          </li>
          <li>Python</li>
          <li>Java</li>
          <li>Figma</li>
        </ul>
      </section>
      <section className={styles.projects}>
        <h2>My Projects</h2>
        <div>
          {Array(5)
            .fill(0)
            .map((_, index) => {
              return (
                <ProjectPreview
                  key={index}
                  title="Nothing to see here..."
                  explaination="This project has not been added yet, or this box is simply here for stylistic purposes."
                />
              );
            })}
        </div>
      </section>
    </main>
  );
}
