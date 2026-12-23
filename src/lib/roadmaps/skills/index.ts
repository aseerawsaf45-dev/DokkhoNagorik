// Skill-based roadmaps: one skill you can add to any career path, grouped by category on the roadmaps page.
import type { PublicRoadmap } from "../types";
import { videoEditingRoadmap } from "./video-editing";
import { motionGraphicsRoadmap } from "./motion-graphics";
import { aiVideoRoadmap } from "./ai-video";
import { mobilePhotographyRoadmap } from "./mobile-photography";
import { photoEditingRoadmap } from "./photo-editing";
import { voiceOverRoadmap } from "./voice-over";
import { graphicDesignRoadmap } from "./graphic-design";
import { contentWritingRoadmap } from "./content-writing";
import { translationSubtitlingRoadmap } from "./translation-subtitling";
import { englishForWorkRoadmap } from "./english-for-work";
import { digitalMarketingRoadmap } from "./digital-marketing";
import { socialMediaManagementRoadmap } from "./social-media-management";
import { seoRoadmap } from "./seo";
import { ecommerceRoadmap } from "./ecommerce";
import { spreadsheetsRoadmap } from "./spreadsheets";
import { virtualAssistantRoadmap } from "./virtual-assistant";
import { webBasicsRoadmap } from "./web-basics";
import { wordpressRoadmap } from "./wordpress";
import { pythonBasicsRoadmap } from "./python-basics";
import { gitGithubRoadmap } from "./git-github";
import { aiAtWorkRoadmap } from "./ai-at-work";
import { autocadDraftingRoadmap } from "./autocad-drafting";
import { freelancingRoadmap } from "./freelancing";
import { scriptingFilmingRoadmap } from "./scripting-filming";
import { presentationDesignRoadmap } from "./presentation-design";
import { salesOutreachRoadmap } from "./sales-outreach";
import { projectManagementRoadmap } from "./project-management";
import { softwareTestingRoadmap } from "./software-testing";
import { aiAutomationRoadmap } from "./ai-automation";
import { runningAgencyRoadmap } from "./running-agency";
import { softwareRoadmaps } from "./software";

export const skillRoadmaps: PublicRoadmap[] = [
  videoEditingRoadmap,
  scriptingFilmingRoadmap,
  motionGraphicsRoadmap,
  aiVideoRoadmap,
  mobilePhotographyRoadmap,
  photoEditingRoadmap,
  voiceOverRoadmap,
  graphicDesignRoadmap,
  presentationDesignRoadmap,
  contentWritingRoadmap,
  translationSubtitlingRoadmap,
  englishForWorkRoadmap,
  digitalMarketingRoadmap,
  socialMediaManagementRoadmap,
  seoRoadmap,
  ecommerceRoadmap,
  salesOutreachRoadmap,
  spreadsheetsRoadmap,
  virtualAssistantRoadmap,
  projectManagementRoadmap,
  webBasicsRoadmap,
  wordpressRoadmap,
  pythonBasicsRoadmap,
  gitGithubRoadmap,
  softwareTestingRoadmap,
  aiAtWorkRoadmap,
  aiAutomationRoadmap,
  autocadDraftingRoadmap,
  freelancingRoadmap,
  runningAgencyRoadmap,
  ...softwareRoadmaps,
];
