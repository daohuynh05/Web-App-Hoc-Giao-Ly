import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Script mẫu tạo phân cảnh (storyboard JSON) chuẩn hóa cho Pipeline Video Giáo lý AI 0đ:
 * Văn bản Giáo lý đã duyệt -> Phân cảnh + Prompt hình nhất quán + Lời thoại TTS -> Dựng Remotion/CapCut -> YouTube.
 */
const sampleStoryboard = {
  lessonSlug: "dau-thanh-gia-dau-chi-nguoi-kito-huu",
  title: "Vì Sao Chúng Em Làm Dấu Thánh Giá?",
  targetDivision: "chien_con",
  aspectRatio: "16:9",
  voicePreset: "vi-VN-warm-storyteller",
  aiDisclosureRequired: true,
  theologicalReviewChecklist: [
    "Lời kinh trích dẫn đúng bản dịch Phụng vụ của HĐGM Việt Nam",
    "Hình ảnh Thánh tượng tôn nghiêm, trong sáng, phù hợp lứa tuổi thiếu nhi",
    "Đã được Linh mục Tuyên úy hoặc Ban Giáo lý xem trước khi đăng YouTube",
  ],
  characterStyleBible: {
    visualStyle:
      "Warm watercolor storybook illustration, gentle golden light, clean outlines, joyful Vietnamese Catholic Eucharistic Youth Movement children wearing white shirt and pink/green neckerchief",
  },
  scenes: [
    {
      sceneNumber: 1,
      durationSeconds: 12,
      cameraMotion: "slow-zoom-in",
      imagePrompt:
        "Two joyful Vietnamese Catholic children standing respectfully in front of a sunny parish church morning, warm watercolor storybook style",
      narrationVi:
        "Chào các em Chiên Con và Ấu Nhi thân mến! Mỗi sáng thức dậy và trước giờ học Giáo lý, cử chỉ đầu tiên chúng mình cùng làm là gì nào?",
      subtitleVi: "Mỗi khi bắt đầu ngày mới, cử chỉ đầu tiên chúng mình làm là gì?",
    },
    {
      sceneNumber: 2,
      durationSeconds: 18,
      cameraMotion: "gentle-pan-right",
      imagePrompt:
        "Catechist gently guiding children making the Sign of the Cross in a bright classroom with a wooden crucifix on the wall, warm watercolor style",
      narrationVi:
        "Đó chính là làm Dấu Thánh Giá: Nhân danh Cha và Con và Thánh Thần. Amen. Qua dấu chỉ này, chúng em tuyên xưng Thiên Chúa Ba Ngôi luôn yêu thương và ở cùng chúng em.",
      subtitleVi: "Nhân danh Cha và Con và Thánh Thần. Amen.",
    },
  ],
};

const outPath = join(__dirname, "sample-storyboard.output.json");
writeFileSync(outPath, JSON.stringify(sampleStoryboard, null, 2), "utf8");
console.log(`Đã xuất file phân cảnh mẫu tại: ${outPath}`);
