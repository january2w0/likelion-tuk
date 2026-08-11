import { Suspense } from "react";

import { auth } from "@/auth";
import {
  getCachedMemberBySlug,
  getCachedMemberMarkdown,
  getCachedMembers,
} from "@/lib/notion-cache";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Crown,
  ExternalLink,
  GraduationCap,
  GitFork,
  Layers3,
} from "lucide-react";
import { ExternalTextLink } from "@/components/ui/text-link";
import { WikiEditor } from "@/components/wiki/wiki-editor";
import styles from "@/components/wiki/wiki.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const members = await getCachedMembers();
    return members.map((member) => ({ slug: member.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  let member: Awaited<ReturnType<typeof getCachedMemberBySlug>>;

  try {
    member = await getCachedMemberBySlug(slug);
  } catch {
    return {
      title: "구성원 기록 | 멋사 TUK 위키",
    };
  }

  if (!member) return {};
  return {
    title: `${member.name} | 멋사 TUK 위키`,
    description: `${member.name} — ${member.department} ${member.cohort}기 ${member.part}`,
  };
}

export default function WikiMemberPage(props: Props) {
  return (
    <Suspense fallback={<main data-surface="sheet" className={styles.wikiRoot} />}>
      <WikiMemberPageContent {...props} />
    </Suspense>
  );
}

async function WikiMemberPageContent({ params }: Props) {
  const { slug } = await params;
  const login = await auth();
  let member: Awaited<ReturnType<typeof getCachedMemberBySlug>>;

  try {
    member = await getCachedMemberBySlug(slug);
  } catch {
    return <WikiConnectionFallback slug={slug} />;
  }

  if (!member) notFound();

  const canEdit = Boolean(
    member.isActive
      && login?.user?.email
      && login.user.email.trim().toLowerCase() === member.email.trim().toLowerCase(),
  );

  let markdown: string | null = null;

  try {
    markdown = await getCachedMemberMarkdown(member.notionPageId);
  } catch {
    markdown = null;
  }

  const infoRows = [
    { icon: GraduationCap, label: "학과", value: member.department },
    { icon: Layers3, label: "파트", value: member.part },
    { icon: BookOpen, label: "기수", value: `${member.cohort}기` },
  ];

  return (
    <div className={`${styles.wikiRoot} ${styles.profileRoot}`}>
      <main className={styles.profileSheet}>
        <h1 className="sr-only">{member.name} 구성원 기록</h1>
        <div className={`${styles.shell} ${styles.profileLayout}`}>
          <aside className={styles.profileAside} aria-label={`${member.name} 기본 정보`}>
            <div className={styles.profileIdentity} data-part={member.part}>
              <div className={styles.profileIdentityMonogram}>
                <span aria-hidden="true">{member.name.charAt(0)}</span>
                {member.github ? (
                  <Image
                    src={`${member.github.replace(/\/$/, "")}.png?size=720`}
                    alt={`${member.name} GitHub 프로필 사진`}
                    fill
                    sizes="(max-width: 48rem) calc(100vw - 2rem), 22rem"
                    className={styles.profileIdentityImage}
                    preload
                  />
                ) : null}
                {member.isExecutive ? (
                  <span className={styles.profileIdentityBadge} aria-label="운영진">
                    <Crown aria-hidden="true" />
                  </span>
                ) : null}
              </div>
              <div className={styles.profileIdentityCopy}>
                <h2>{member.name}</h2>
              </div>
            </div>

            <dl className={styles.infoList}>
              {infoRows.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <dt><Icon aria-hidden="true" /> {label}</dt>
                  <dd>{value || "미기재"}</dd>
                </div>
              ))}
              {member.github ? (
                <div>
                  <dt><GitFork aria-hidden="true" /> GitHub</dt>
                  <dd>
                    <ExternalTextLink href={member.github} mode="inline" target="_blank">
                      프로필 보기 <ExternalLink aria-hidden="true" />
                    </ExternalTextLink>
                  </dd>
                </div>
              ) : null}
            </dl>
          </aside>

          <article className={styles.profileArticle}>
            <div className={styles.articleHeading}>
              <div>
                <h2>배우고 만든 것들</h2>
              </div>
              <p>
                구성원이 직접 남긴 소개와 활동 기록입니다. 기록은 인증 후 수정할
                수 있으며 Notion에 함께 반영됩니다.
              </p>
            </div>

            {markdown === null ? (
              <div className={styles.contentUnavailable} role="status">
                <span>CONTENT CONNECTION</span>
                <h3>활동 기록을 불러오지 못했습니다.</h3>
                <p>데이터 연결을 확인한 뒤 다시 시도해주세요.</p>
              </div>
            ) : (
              <WikiEditor
                pageId={member.notionPageId}
                initialMarkdown={markdown}
                canEdit={canEdit}
                isAuthenticated={Boolean(login?.user)}
                editorName={canEdit ? member.name : undefined}
              />
            )}
          </article>
        </div>
      </main>
    </div>
  );
}

function WikiConnectionFallback({ slug }: { slug: string }) {
  return (
    <div className={styles.wikiRoot}>
      <header className={styles.profileHero}>
        <div className={styles.shell}>
          <div className={styles.profileNav}>
            <Link href="/wiki">
              <ArrowLeft aria-hidden="true" /> 전체 구성원
            </Link>
            <span>PEOPLE / CONNECTION</span>
          </div>

          <div className={styles.profileHeroGrid}>
            <div className={styles.profileTitle}>
              <div className={styles.profileFlags}>
                <span>DATA CONNECTION</span>
              </div>
              <h1>연결 대기</h1>
              <p>구성원 기록을 불러오지 못했습니다. 잠시 후 다시 시도해주세요.</p>
            </div>

            <div className={styles.profileMonogram} aria-hidden="true">
              <span>!</span>
              <i>{slug}</i>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
