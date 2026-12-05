import { FiBriefcase, FiCheckCircle } from "react-icons/fi";
import GlassCard from "@/src/shared/ui/GlassCard";
import SectionHeader from "@/src/shared/ui/SectionHeader";

export const CAREER_TIMELINE = [
  {
    company: "(주)사파이어스트림테크놀로지",
    department: "System SW",
    role: "Frontend Developer (전임)",
    period: "2026.10 ~ 현재",
    isCurrent: true,
    highlights: [
      "소속 법인 변경으로 이관. 아래 썬더소프트코리아와 같은 팀에서 같은 업무를 이어서 수행 중",
      "FE 중앙 룰셋 기반 권한을 서버 권한 API 기반으로 7단계에 걸쳐 전환 (FE 담당, 권한 DB · API는 BE 구현)",
      "관리자가 권한 규칙을 직접 관리하는 화면 구현 (여러 사용자 일괄 추가 지원)",
      "Vitest · React Testing Library 도입, GitLab CI 커밋 · MR 2단계 자동 검증 적용 (권한 테스트 작성은 Claude에 위임하고 결과를 확인)",
    ],
  },
  {
    company: "(주)썬더소프트코리아",
    department: "System SW",
    role: "Frontend Developer (전임)",
    period: "2023.01 ~ 2026.09",
    isCurrent: false,
    highlights: [
      "바닐라 JS 레거시 8개를 React 단일 플랫폼으로 통합, FSD 아키텍처 및 공용 위젯 체계를 설계해 플랫폼을 확장",
      "화면 66곳의 권한 분기를 FE 중앙 룰셋과 공용 판정 함수로 통합",
      "JS 코드베이스에 TypeScript를 신규 기능부터 점진 도입 (전환 진행 중)",
      "바닐라 JS 환경에서 차트 27개 대시보드 구축, 메일 리포트 자동화 리팩토링 · 운영 => React 전환 프로젝트로 이어짐",
    ],
  },
];

export default function ExperienceSummary() {
  return (
    <GlassCard className="p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-brand-muted/30 pb-4">
        <SectionHeader
          icon={<FiBriefcase className="w-5 h-5" />}
          title="Career Timeline"
          iconBg="bg-brand-pink/40"
        />
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:-translate-x-1/2 before:w-0.5 before:bg-brand-muted/30">
        {CAREER_TIMELINE.map((item, idx) => (
          <div key={idx} className="relative pl-9 space-y-2">
            {/* Timeline Dot Indicator */}
            <span
              className={`absolute left-3.5 top-1.5 w-3 h-3 rounded-full border-2 transform -translate-x-1/2 ${
                item.isCurrent
                  ? "bg-brand-pink-dark border-brand-pink ring-4 ring-brand-pink/30"
                  : "bg-brand-muted border-white dark:border-brand-dark-card"
              }`}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <div>
                <h3 className="font-bold text-brand-dark dark:text-brand-light text-base flex items-center gap-2 flex-wrap">
                  <span>{item.company}</span>
                  <span className="text-xs font-semibold text-brand-accent dark:text-brand-muted bg-brand-muted/15 dark:bg-brand-muted/10 px-2.5 py-0.5 rounded-full border border-brand-muted/30">
                    {item.department}
                  </span>
                </h3>
                <p className="text-xs text-brand-dark/70 dark:text-brand-light/70 mt-0.5 font-medium">
                  {item.role}
                </p>
              </div>

              <span
                className={`text-xs font-bold px-3 py-1 rounded-full self-start sm:self-auto shadow-2xs border ${
                  item.isCurrent
                    ? "bg-brand-pink/40 text-brand-dark dark:text-brand-light border-brand-pink"
                    : "bg-brand-muted/20 text-brand-dark/80 dark:text-brand-light/80 border-brand-muted/40"
                }`}
              >
                {item.period}
              </span>
            </div>

            <ul className="space-y-1.5 pt-1">
              {item.highlights.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs sm:text-sm text-brand-dark/80 dark:text-brand-light/80"
                >
                  <FiCheckCircle className="w-3.5 h-3.5 text-brand-accent dark:text-brand-muted shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
