import type { Metadata } from "next";
import { unstable_rethrow } from "next/navigation";
import { MemberDirectory } from "@/components/wiki/member-directory";
import { getCachedMembers } from "@/lib/notion-cache";
import styles from "@/components/wiki/member-directory.module.css";

export const metadata: Metadata = {
  title: "사람 위키 | LIKELION TUK",
  description: "멋쟁이사자처럼 한국공학대학교 구성원과 활동 기록을 살펴보세요.",
  alternates: { canonical: "/wiki" },
};

export default async function WikiPage() {
  const { members, isUnavailable } = await loadMembers();
  const directoryMembers = members.map((member) => ({
    id: member.id,
    slug: member.slug,
    name: member.name,
    github: member.github,
    department: member.department,
    part: member.part,
    cohort: member.cohort,
    isExecutive: member.isExecutive,
    isActive: member.isActive,
  }));
  return (
    <div className={styles.directoryPage} data-surface="sheet">
      <MemberDirectory
        members={directoryMembers}
        isUnavailable={isUnavailable}
      />
    </div>
  );
}

async function loadMembers() {
  try {
    return {
      members: await getCachedMembers(),
      isUnavailable: false,
    };
  } catch (error) {
    unstable_rethrow(error);
    return {
      members: [],
      isUnavailable: true,
    };
  }
}
