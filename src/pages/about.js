import React from 'react';
import Layout from '@theme/Layout';
import Translate, { translate } from '@docusaurus/Translate';
import styles from './about.module.css';

const leaders = ['Cute Mila'];
const officers = ['Karen Jay', 'Tear', 'Panda Goes Slayer', 'Sephiria Mesmerize', 'Kunvie Zhan', 'Tinetine'];

function MemberList({ title, members, className }) {
    return (
        <section className={`${styles.rosterGroup} ${className}`}>
            <h2>{title}</h2>
            <ul>
                {members.map((member) => (
                    <li key={member}>{member}</li>
                ))}
            </ul>
        </section>
    );
}

export default function About() {
    return (
        <Layout
            title={translate({ id: 'about.meta.title', message: 'About Zen' })}
            description={translate({
                id: 'about.meta.description',
                message: "Zen is an international DoA speed clear guild.",
            })}
        >
            <main className={styles.page}>
                <section className={styles.hero}>
                    <div className={styles.copy}>
                        <p className={styles.eyebrow}>Anguish Management</p>
                        <h1>
                            <Translate id="about.title">About the guild</Translate>
                        </h1>
                        <p className={styles.lead}>
                            <Translate id="about.lead">
                                Zen is an international DoA SC guild with lots of frenchies.
                            </Translate>
                        </p>
                        <div className={styles.notes}>
                            <p>
                                <Translate id="about.schedule">
                                    We mainly run DoA 6-0, and runs are usually formed around 20:30 CET.
                                </Translate>
                            </p>
                            <p>
                                <Translate id="about.recruitment">
                                    Recruitment is open again. We welcome any motivated players who want to run with us.
                                </Translate>
                            </p>
                            <div className={styles.noteBlock}>
                                <h2>
                                    <Translate id="about.recruitmentGuidelines.title">Recruitment guidelines</Translate>
                                </h2>
                                <ul>
                                    <li>
                                        <Translate id="about.recruitmentGuidelines.doasc">
                                            We play nearly exclusively DoASC.
                                        </Translate>
                                    </li>
                                    <li>
                                        <Translate id="about.recruitmentGuidelines.french">
                                            The core of the guild is composed of French players, so enjoying the French accent is a must.
                                        </Translate>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={styles.mascotFrame} aria-hidden="true">
                        <img src="/img/zen-mallyx.webp" alt="" width="587" height="680" />
                    </div>
                </section>

                <section className={styles.roster} aria-label={translate({ id: 'about.roster.aria', message: 'Guild roster' })}>
                    <MemberList className={styles.leaders} title={translate({ id: 'about.leaders', message: 'Leaders' })} members={leaders} />
                    <MemberList className={styles.officers} title={translate({ id: 'about.officers', message: 'Officers' })} members={officers} />
                </section>
            </main>
        </Layout>
    );
}
