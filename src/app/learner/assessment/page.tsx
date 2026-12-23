import { redirect } from "next/navigation";

/** The old one-off skill check. Quizzes and exams now live on Assessments. */
export default function SkillCheckPage() {
  redirect("/learner/assessments");
}
