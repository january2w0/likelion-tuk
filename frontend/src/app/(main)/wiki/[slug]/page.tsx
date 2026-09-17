import type { Metadata } from "next";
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
  GitFork,
  Layers3,
} from "lucide-react";
import { ExternalTextLink, TextLink } from "@/components/ui/text-link";
import { WikiEditor } from "@/components/wiki/wiki-editor";
import styles from "@/components/wiki/wiki.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const members = await getCachedMembers();
    return members.slice(0, 1).map((member) => ({ slug: member.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let member: Awaited<ReturnType<typeof getCachedMemberBySlug>>;

  try {
    member = await getCachedMemberBySlug(slug);
  } catch {
    return {
      title: "구성원 기록 | 멋사 TUK 위키",
      robots: { index: false },
    };
  }

  if (!member) return { robots: { index: false } };
  return {
    title: `${member.name} | 멋사 TUK 위키`,
    description: `${member.name} — ${member.department} ${member.cohort}기 ${member.part}`,
    alternates: { canonical: `/wiki/${encodeURIComponent(slug)}` },
  };
}

export default function WikiMemberPage(props: Props) {
  return <WikiMemberPageContent {...props} />;
}

async function WikiMemberPageContent({ params }: Props) {
  const { slug } = await params;
  let member: Awaited<ReturnType<typeof getCachedMemberBySlug>>;

  try {
    member = await getCachedMemberBySlug(slug);
  } catch {
    return <WikiConnectionFallback slug={slug} />;
  }

  if (!member) notFound();

  const [markdownResult, membersResult] = await Promise.allSettled([
    getCachedMemberMarkdown(member.notionPageId),
    getCachedMembers(),
  ]);
  const markdown = markdownResult.status === "fulfilled" ? markdownResult.value : null;
  const otherMembers = membersResult.status === "fulfilled"
    ? membersResult.value
      .filter((candidate) => (
        candidate.slug !== member.slug
        && candidate.isActive
        && candidate.cohort === member.cohort
      ))
      .sort((first, second) => (
        getStableMemberOrder(`${member.slug}:${first.slug}`)
        - getStableMemberOrder(`${member.slug}:${second.slug}`)
      ))
      .slice(0, 5)
    : [];

  const infoRows = [
    { icon: BookOpen, label: "기수", value: `${member.cohort}기` },
    { icon: Layers3, label: "파트", value: member.part },
  ];

  return (
    <div className={`${styles.wikiRoot} ${styles.profileRoot}`}>
      <div className={styles.profileSheet} data-surface="sheet">
        <h1 className="sr-only">{member.name} 구성원 기록</h1>
        <div className={`${styles.shell} ${styles.profileBackRow}`}>
          <TextLink
            href="/wiki"
            mode="standalone"
            emphasis="muted"
            className={styles.profileBackLink}
          >
            <ArrowLeft aria-hidden="true" />
            위키 목록
          </TextLink>
        </div>
        <div className={`${styles.shell} ${styles.profileLayout}`}>
          <aside className={styles.profileAside} aria-label={`${member.name} 기본 정보`}>
            <section className={styles.profileCard}>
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
                      <ExternalTextLink
                        href={member.github}
                        mode="inline"
                        target="_blank"
                        className={styles.profileGithubLink}
                      >
                        프로필 보기 <ExternalLink aria-hidden="true" />
                      </ExternalTextLink>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </section>

            {otherMembers.length > 0 ? (
              <nav className={styles.profileMemberDirectory} aria-labelledby="other-members-title">
                <div className={styles.profileMemberDirectoryHeader}>
                  <h2 id="other-members-title">다른 구성원</h2>
                </div>
                <ul>
                  {otherMembers.map((otherMember) => (
                    <li key={otherMember.id}>
                      <Link href={`/wiki/${otherMember.slug}`}>
                        <span>{otherMember.name}</span>
                        <small>{otherMember.part}</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </aside>

          <article className={styles.profileArticle}>
            {markdown === null ? (
              <div className={styles.contentUnavailable} role="status">
                <span>CONTENT CONNECTION</span>
                <h3>활동 기록을 불러오지 못했습니다.</h3>
                <p>데이터 연결을 확인한 뒤 다시 시도해주세요.</p>
              </div>
            ) : (
              <div className={styles.profileContentPanel}>
                <Suspense
                  fallback={(
                    <WikiEditor
                      pageId={member.notionPageId}
                      initialMarkdown={markdown}
                      canEdit={false}
                      isAuthenticated={false}
                      showEditHint={false}
                    />
                  )}
                >
                  <PersonalizedWikiEditor member={member} markdown={markdown} />
                </Suspense>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}

async function PersonalizedWikiEditor({
  member,
  markdown,
}: {
  member: NonNullable<Awaited<ReturnType<typeof getCachedMemberBySlug>>>;
  markdown: string;
}) {
  const login = await auth();
  const canEdit = Boolean(
    member.isActive
      && login?.user?.email
      && login.user.email.trim().toLowerCase() === member.email.trim().toLowerCase(),
  );

  return (
    <WikiEditor
      pageId={member.notionPageId}
      initialMarkdown={markdown}
      canEdit={canEdit}
      isAuthenticated={Boolean(login?.user)}
      editorName={canEdit ? member.name : undefined}
      showEditHint={false}
      visualEditing
    />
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

function getStableMemberOrder(value: string) {
  let hash = 2166136261;

  for (const character of value) {
    hash ^= character.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}
