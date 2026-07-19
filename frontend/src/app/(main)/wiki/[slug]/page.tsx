import { getMemberBySlug, getPageMarkdown, getAllMembers } from "@/lib/notion";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Crown,
  Database,
  GraduationCap,
  Hash,
  Layers3,
  Users,
} from "lucide-react";
import { WikiEditor } from "@/components/wiki/wiki-editor";
import styles from "@/components/wiki/wiki.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

export async function generateStaticParams() {
  const members = await getAllMembers();
  return members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const member = await getMemberBySlug(slug);
  if (!member) return {};
  return {
    title: `${member.name} | 멋사 TUK 위키`,
    description: `${member.name} — ${member.department} ${member.cohort}기 ${member.part}`,
  };
}

export default async function WikiMemberPage({ params }: Props) {
  const { slug } = await params;
  const member = await getMemberBySlug(slug);
  if (!member) notFound();

  const markdown = await getPageMarkdown(member.notionPageId);
  const infoRows = [
    { icon: Hash, label: "학번", value: member.studentId },
    { icon: GraduationCap, label: "학과", value: member.department },
    { icon: Layers3, label: "파트", value: member.part },
    { icon: Users, label: "파트장", value: member.leader },
    { icon: BookOpen, label: "기수", value: `${member.cohort}기` },
  ];

  return (
    <div className={styles.wikiRoot}>
      <header className={styles.profileHero} data-part={member.part}>
        <div className={styles.shell}>
          <div className={styles.profileNav}>
            <Link href="/wiki">
              <ArrowLeft aria-hidden="true" /> 전체 구성원
            </Link>
            <span>PEOPLE / {String(member.cohort).padStart(2, "0")}</span>
          </div>

          <div className={styles.profileHeroGrid}>
            <div className={styles.profileTitle}>
              <div className={styles.profileFlags}>
                <span>{member.part}</span>
                {member.isExecutive ? (
                  <span><Crown aria-hidden="true" /> 운영진</span>
                ) : null}
              </div>
              <h1>{member.name}</h1>
              <p>
                {member.cohort}기 · {member.department}
              </p>
            </div>

            <div className={styles.profileMonogram} aria-hidden="true">
              <span>{member.name.charAt(0)}</span>
              <i>{member.part}</i>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.profileSheet}>
        <div className={`${styles.shell} ${styles.profileLayout}`}>
          <article className={styles.profileArticle}>
            <div className={styles.articleHeading}>
              <div>
                <p className={styles.paperEyebrow}>Personal record</p>
                <h2>배우고 만든 것들</h2>
              </div>
              <p>
                구성원이 직접 남긴 소개와 활동 기록입니다. 기록은 인증 후 수정할
                수 있으며 Notion에 함께 반영됩니다.
              </p>
            </div>

            <WikiEditor pageId={member.notionPageId} initialMarkdown={markdown} />
          </article>

          <aside className={styles.profileAside} aria-label={`${member.name} 기본 정보`}>
            <div className={styles.recordNumber}>
              <span>MEMBER RECORD</span>
              <strong>{String(member.cohort).padStart(2, "0")}</strong>
            </div>

            <dl className={styles.infoList}>
              {infoRows.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <dt><Icon aria-hidden="true" /> {label}</dt>
                  <dd>{value || "미기재"}</dd>
                </div>
              ))}
              <div>
                <dt><span className={styles.statusDot} data-active={member.isActive} /> 활동 상태</dt>
                <dd>{member.isActive ? "활동 중" : "기록 보관"}</dd>
              </div>
            </dl>

            <div className={styles.sourceNote}>
              <Database aria-hidden="true" />
              <span>Source</span>
              <strong>Notion DB</strong>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
