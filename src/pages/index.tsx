import type { ReactNode } from "react"
import clsx from "clsx"
import Link from "@docusaurus/Link"
import useDocusaurusContext from "@docusaurus/useDocusaurusContext"
import Layout from "@theme/Layout"
import Heading from "@theme/Heading"

import styles from "./index.module.css"

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout description={siteConfig.tagline}>
      <main className={styles.hero}>
        <div className={styles.container}>
          <Heading as="h1" className={styles.title}>
            Pitside For FRC
          </Heading>
          <p className={styles.text}>{siteConfig.tagline}</p>
          <div className={styles.actions}>
            <Link
              className={clsx("button button--primary", styles.button)}
              to="/welcome"
            >
              Get Started
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  )
}
