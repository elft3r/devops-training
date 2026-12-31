import React from "react";
import styles from "./styles.module.css";

const FeatureList = [
  {
    title: "Understand the basics",
    Svg: require("@site/static/img/undraw_docusaurus_mountain.svg").default,
    description: (
      <>
        DevOps covers a lot of ground and it can be difficult to find a starting
        point. With these resource you get the basics and links to additional
        resources.
      </>
    ),
  },
  {
    title: "Not technology driven",
    Svg: require("@site/static/img/undraw_docusaurus_tree.svg").default,
    description: (
      <>
        Technical people always try to focus on technicalities. Here, the focus
        is on the core concepts. Technologies change faster than the core
        concepts.
      </>
    ),
  },
  {
    title: "Hands-on tutorials",
    Svg: require("@site/static/img/undraw_docusaurus_react.svg").default,
    description: (
      <>
        Skill-based tutorials to get hands-on experience with DevOps. Depending
        on whether you&apos;re a developer or from operations you can start
        applying the concepts and strengthen your skills.
      </>
    ),
  },
];

// React 19 ignores propTypes, so there is nothing to declare here.
// eslint-disable-next-line react/prop-types
function Feature({ Svg, title, description }) {
  return (
    <div className="col col--4">
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
