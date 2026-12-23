import type {
  LearningPathItem,
  LessonItem,
  ParishClassItem,
  ParishOrgItem,
} from "./types";

export const SEED_LESSONS: LessonItem[] = [
  {
    id: "les-dau-thanh-gia",
    unitId: "unit-gap-go-chua",
    ownerOrgId: null,
    slug: "dau-thanh-gia-dau-chi-nguoi-kito-huu",
    title: "Bài 1: Dấu Thánh Giá – Dấu Chỉ Người Kitô Hữu",
    summary:
      "Tìm hiểu ý nghĩa của việc làm Dấu Thánh Giá mỗi khi bắt đầu ngày mới, trước giờ cầu nguyện và học Giáo lý.",
    division: "chien_con",
    xpReward: 20,
    estimatedMinutes: 5,
    memorizeText:
      "Nhân danh Cha và Con và Thánh Thần. Amen.",
    memorizeSource: "Tin Mừng theo Thánh Mátthêu 28,19",
    status: "published",
    reviewedByName: "Lm. Giuse Trần Minh Hòa (Tuyên úy Xứ đoàn)",
    steps: [
      {
        id: "step-dtg-1",
        stepType: "video",
        title: "Xem hoạt họa: Vì sao chúng em làm Dấu Thánh Giá?",
        video: {
          id: "vid-dtg-1",
          title: "Ý nghĩa Dấu Thánh Giá cho Thiếu Nhi",
          provider: "youtube",
          providerVideoId: "M7lc1UVf-VE",
          startSeconds: 0,
          durationSeconds: 180,
          isAiGenerated: true,
          isKidSafe: true,
          sourceChannel: "Kênh Hoạt Họa Giáo Lý TNTT (Mẫu Demo)",
        },
        contentParagraphs: [
          "Mỗi khi làm Dấu Thánh Giá, chúng em tuyên xưng niềm tin vào Thiên Chúa Ba Ngôi: Chúa Cha, Chúa Con và Chúa Thánh Thần.",
          "Hình Thánh Giá nhắc chúng em nhớ Chúa Giêsu đã yêu thương và hy sinh vì chúng em.",
        ],
      },
      {
        id: "step-dtg-2",
        stepType: "reading",
        title: "Cách làm Dấu Thánh Giá trang nghiêm",
        contentParagraphs: [
          "1. Đặt tay phải lên trán và đọc: «Nhân danh Cha» — xin Chúa thánh hóa mọi suy nghĩ của em.",
          "2. Đặt tay xuống ngực và đọc: «và Con» — xin Chúa giữ gìn trái tim em luôn biết yêu thương.",
          "3. Đưa tay sang vai trái rồi vai phải và đọc: «và Thánh Thần. Amen.» — xin Chúa ban sức mạnh cho đôi tay em làm việc lành.",
        ],
        highlightQuote: {
          text: "Nhân danh Cha và Con và Thánh Thần. Amen.",
          source: "Mt 28,19",
        },
      },
      {
        id: "step-dtg-3",
        stepType: "multiple_choice",
        title: "Câu hỏi 1: Hai mầu nhiệm lớn trong Dấu Thánh Giá",
        question: {
          prompt:
            "Khi làm Dấu Thánh Giá, người Kitô hữu tuyên xưng những mầu nhiệm chính yếu nào của đức tin?",
          options: [
            {
              id: "opt-a",
              text: "Mầu nhiệm Thiên Chúa Ba Ngôi và Mầu nhiệm Chúa Giêsu Cứu Chuộc",
            },
            {
              id: "opt-b",
              text: "Chỉ nhắc lại lịch sử các vị vua Israel thời Cựu Ước",
            },
            {
              id: "opt-c",
              text: "Một lời chào xã giao thông thường không liên quan đến cầu nguyện",
            },
          ],
          correctOptionId: "opt-a",
          explanation:
            "Lời đọc «Nhân danh Cha và Con và Thánh Thần» tuyên xưng Thiên Chúa Ba Ngôi, còn cử chỉ vẽ hình Thánh Giá tuyên xưng công ơn Cứu Chuộc của Chúa Giêsu (GLHTCG số 2157).",
          scriptureRef: "GLHTCG 2157",
        },
      },
      {
        id: "step-dtg-4",
        stepType: "order_events",
        title: "Câu hỏi 2: Sắp xếp thứ tự cử chỉ làm Dấu Thánh Giá",
        question: {
          prompt:
            "Em hãy chọn đúng thứ tự từ đầu đến cuối khi làm Dấu Thánh Giá đơn:",
          orderedItems: [
            { id: "ord-1", text: "Đặt tay lên trán: Nhân danh Cha" },
            { id: "ord-2", text: "Đặt tay xuống ngực: và Con" },
            { id: "ord-3", text: "Chạm vai trái sang vai phải: và Thánh Thần" },
            { id: "ord-4", text: "Chắp tay thưa: Amen" },
          ],
          explanation:
            "Từ trán → ngực → vai trái → vai phải → chắp tay Amen giúp thân xác và tâm hồn cùng hướng về Thiên Chúa.",
        },
      },
      {
        id: "step-dtg-5",
        stepType: "true_false",
        title: "Câu hỏi 3: Thái độ khi làm Dấu",
        question: {
          prompt:
            "Chúng em nên làm Dấu Thánh Giá thật vội vàng, qua loa cho xong trước khi ăn cơm hoặc vào nhà thờ. Đúng hay Sai?",
          correctBoolean: false,
          explanation:
            "Sai. Làm Dấu Thánh Giá là một lời cầu nguyện trang trọng, nên cần làm khoan thai, rõ ràng và với lòng yêu mến Chúa.",
        },
      },
    ],
  },
  {
    id: "les-kinh-lay-cha",
    unitId: "unit-gap-go-chua",
    ownerOrgId: null,
    slug: "kinh-lay-cha-loi-kinh-chua-giesu-day",
    title: "Bài 2: Kinh Lạy Cha – Lời Kinh Chúa Giêsu Dạy",
    summary:
      "Học lời kinh cao quý nhất do chính Chúa Giêsu dạy các môn đệ để thưa chuyện với Thiên Chúa là Cha yêu thương.",
    division: "au_nhi",
    xpReward: 25,
    estimatedMinutes: 6,
    memorizeText:
      "Lạy Cha chúng con ở trên trời, chúng con nguyện danh Cha cả sáng, Nước Cha trị đến, ý Cha thể hiện dưới đất cũng như trên trời.",
    memorizeSource: "Tin Mừng theo Thánh Mátthêu 6,9-10",
    status: "published",
    reviewedByName: "Lm. Giuse Trần Minh Hòa",
    steps: [
      {
        id: "step-klc-1",
        stepType: "video",
        title: "Video bài giảng: Chúa Giêsu dạy các môn đệ cầu nguyện",
        video: {
          id: "vid-klc-1",
          title: "Chúa Giêsu dạy Kinh Lạy Cha trên núi",
          provider: "youtube",
          providerVideoId: "ysz5S6PUM-U",
          startSeconds: 0,
          durationSeconds: 210,
          isAiGenerated: true,
          isKidSafe: true,
          sourceChannel: "Kho Hoạt Họa Kinh Thánh AI",
        },
        contentParagraphs: [
          "Một hôm, các môn đệ thưa với Chúa Giêsu: «Thưa Thầy, xin dạy chúng con cầu nguyện.»",
          "Chúa Giêsu đã dạy các ông gọi Thiên Chúa là CHA với tất cả lòng tin tưởng của người con thảo.",
        ],
      },
      {
        id: "step-klc-2",
        stepType: "reading",
        title: "Bảy lời cầu xin trong Kinh Lạy Cha",
        contentParagraphs: [
          "• Ba lời nguyện đầu hướng về vinh quang Thiên Chúa Cha: Danh Cha cả sáng, Nước Cha trị đến, Ý Cha thể hiện.",
          "• Bốn lời nguyện sau dâng lên Cha những nhu cầu của con người: lương thực hằng ngày, ơn tha thứ như chúng con cũng tha kẻ có lỗi, đừng để sa chước cám dỗ, và cứu khỏi sự dữ.",
        ],
        highlightQuote: {
          text: "Kinh Lạy Cha thực sự là bản tóm lược toàn bộ Tin Mừng.",
          source: "GLHTCG số 2761",
        },
      },
      {
        id: "step-klc-3",
        stepType: "fill_blank",
        title: "Câu hỏi 1: Điền từ còn thiếu trong Kinh Lạy Cha",
        question: {
          prompt: "Chọn từ đúng để hoàn chỉnh lời cầu nguyện Chúa Giêsu dạy:",
          sentenceWithBlank:
            "Xin Cha cho chúng con hôm nay ___ hằng ngày, và tha nợ chúng con.",
          acceptedAnswers: ["lương thực"],
          wordBank: ["lương thực", "kho báu", "phần thưởng", "danh vọng"],
          explanation:
            "«Xin Cha cho chúng con hôm nay lương thực hằng ngày» nhắc chúng ta sống phó thác vào sự quan phòng của Chúa Cha cả về phần xác lẫn Lời Chúa và Thánh Thể nuôi sống linh hồn.",
          scriptureRef: "Mt 6,11",
        },
      },
      {
        id: "step-klc-4",
        stepType: "multiple_choice",
        title: "Câu hỏi 2: Điều kiện để đón nhận ơn tha thứ",
        question: {
          prompt:
            "Trong Kinh Lạy Cha, khi xin Chúa tha nợ (tha lỗi) cho mình, chúng em cũng hứa điều gì?",
          options: [
            {
              id: "opt-1",
              text: "Như chúng con cũng tha kẻ có lỗi với chúng con",
            },
            {
              id: "opt-2",
              text: "Chỉ tha thứ cho những bạn chơi thân với mình",
            },
            {
              id: "opt-3",
              text: "Chờ người khác xin lỗi trước rồi mới tha",
            },
          ],
          correctOptionId: "opt-1",
          explanation:
            "Tình thương của Thiên Chúa mời gọi chúng em mở lòng tha thứ cho anh chị em xung quanh (Mt 6,12.14).",
          scriptureRef: "Mt 6,12",
        },
      },
    ],
  },
  {
    id: "les-bi-tich-thanh-the",
    unitId: "unit-gap-go-chua",
    ownerOrgId: null,
    slug: "bi-tich-thanh-the-chua-giesu-o-cung-chung-em",
    title: "Bài 3: Bí Tích Thánh Thể – Nguồn Sống Thiếu Nhi",
    summary:
      "Khám phá tình yêu Chúa Giêsu hiện diện thật sự trong Bí tích Thánh Thể – trung tâm đời sống đoàn sinh TNTT.",
    division: "au_nhi",
    xpReward: 30,
    estimatedMinutes: 7,
    memorizeText:
      "Chính Thầy là bánh trường sinh từ trời xuống; ai ăn bánh này, sẽ được sống muôn đời.",
    memorizeSource: "Tin Mừng theo Thánh Gioan 6,51",
    status: "published",
    reviewedByName: "Lm. Phanxicô Nguyễn Quốc Bảo",
    steps: [
      {
        id: "step-tt-1",
        stepType: "reading",
        title: "Bữa Tiệc Ly và quà tặng Thánh Thể",
        contentParagraphs: [
          "Trong đêm trước khi chịu khổ nạn, Chúa Giêsu cầm lấy bánh, dâng lời tạ ơn, bẻ ra và trao cho các môn đệ mà nói: «Tất cả anh em hãy nhận lấy mà ăn, vì này là Mình Thầy, sẽ bị nộp vì anh em.»",
          "Trong Phong trào Thiếu Nhi Thánh Thể, Chúa Giêsu Thánh Thể chính là Lý Tưởng, là Người Bạn Lớn luôn đồng hành với mỗi đoàn sinh.",
        ],
        highlightQuote: {
          text: "Chính Thầy là bánh trường sinh từ trời xuống.",
          source: "Ga 6,51",
        },
      },
      {
        id: "step-tt-2",
        stepType: "multiple_choice",
        title: "Câu hỏi 1: Sự hiện diện của Chúa Giêsu",
        question: {
          prompt:
            "Sau lời truyền phép của linh mục trong Thánh Lễ, bánh và rượu trở nên gì?",
          options: [
            {
              id: "tt-a",
              text: "Trở nên Mình và Máu Thánh thật sự của Chúa Giêsu Kitô",
            },
            {
              id: "tt-b",
              text: "Chỉ là bánh bình thường để kỷ niệm bữa ăn xưa",
            },
            {
              id: "tt-c",
              text: "Chỉ là biểu tượng do cộng đoàn tự đặt ra",
            },
          ],
          correctOptionId: "tt-a",
          explanation:
            "Hội Thánh tin thật rằng qua lời truyền phép và quyền năng Chúa Thánh Thần, bản thể bánh và rượu biến đổi thành Mình và Máu Chúa Kitô (GLHTCG 1374-1376).",
          scriptureRef: "GLHTCG 1376",
        },
      },
      {
        id: "step-tt-3",
        stepType: "true_false",
        title: "Câu hỏi 2: Rước lễ thiêng liêng",
        question: {
          prompt:
            "Các em Chiên Con chưa đến tuổi Rước Lễ Lần Đầu vẫn có thể «Rước lễ thiêng liêng» bằng cách thưa chuyện và ước ao đón Chúa Giêsu ngự vào lòng mình. Đúng hay Sai?",
          correctBoolean: true,
          explanation:
            "Đúng! Rước lễ thiêng liêng và viếng Chúa Giêsu Thánh Thể là thực hành rất đẹp của đoàn sinh Thiếu Nhi Thánh Thể ở mọi lứa tuổi.",
        },
      },
    ],
  },
  {
    id: "les-bon-khau-hieu-tntt",
    unitId: "unit-linh-dao-tntt",
    ownerOrgId: null,
    slug: "cau-nguyen-ruoc-le-hy-sinh-lam-viec-tong-do",
    title: "Bài 4: Bốn Khẩu Hiệu Vàng Của Thiếu Nhi Thánh Thể",
    summary:
      "Thực hành Ngày Sống Thánh Thể qua bốn trụ cột: Cầu Nguyện, Rước Lễ, Hy Sinh và Làm Việc Tông Đồ.",
    division: "au_nhi",
    xpReward: 25,
    estimatedMinutes: 5,
    memorizeText:
      "Cầu Nguyện – Rước Lễ – Hy Sinh – Làm Việc Tông Đồ.",
    memorizeSource: "Nội Quy Phong Trào Thiếu Nhi Thánh Thể",
    status: "published",
    reviewedByName: "Lm. Giuse Trần Minh Hòa",
    steps: [
      {
        id: "step-kh-1",
        stepType: "reading",
        title: "Bó hoa thiêng dâng Chúa mỗi ngày",
        contentParagraphs: [
          "1. Cầu Nguyện: Dâng ngày mới sáng tối, trò chuyện thân tình với Chúa.",
          "2. Rước Lễ: Tham dự Thánh Lễ sốt sắng, rước Chúa thực sự hoặc rước lễ thiêng liêng.",
          "3. Hy Sinh: Vâng lời cha mẹ, nhường nhịn bạn bè, chu toàn bổn phận học tập với nụ cười.",
          "4. Làm Việc Tông Đồ: Giúp đỡ người xung quanh và làm chứng cho Chúa bằng đời sống ngoan hiền.",
        ],
        highlightQuote: {
          text: "Mỗi việc nhỏ làm vì yêu mến Chúa đều trở thành một bông hoa thiêng quý giá.",
          source: "Linh đạo TNTT",
        },
      },
      {
        id: "step-kh-2",
        stepType: "order_events",
        title: "Câu hỏi 1: Thứ tự 4 tôn chỉ sống của TNTT",
        question: {
          prompt: "Sắp xếp đúng thứ tự 4 khẩu hiệu quen thuộc của đoàn sinh TNTT:",
          orderedItems: [
            { id: "kh-1", text: "Cầu Nguyện" },
            { id: "kh-2", text: "Rước Lễ" },
            { id: "kh-3", text: "Hy Sinh" },
            { id: "kh-4", text: "Làm Việc Tông Đồ" },
          ],
          explanation:
            "Cầu Nguyện – Rước Lễ kết hiệp ta với Chúa; Hy Sinh – Làm Việc Tông Đồ đem tình yêu Chúa lan tỏa đến tha nhân.",
        },
      },
      {
        id: "step-kh-3",
        stepType: "multiple_choice",
        title: "Câu hỏi 2: Sống Hy Sinh hằng ngày",
        question: {
          prompt: "Việc làm nào dưới đây thể hiện đúng tinh thần «Hy Sinh» của đoàn sinh TNTT?",
          options: [
            {
              id: "hs-1",
              text: "Tự giác tắt trò chơi điện tử để phụ ba mẹ dọn cơm với thái độ vui vẻ",
            },
            {
              id: "hs-2",
              text: "Làm việc giúp ba mẹ nhưng nhăn nhó và kể công",
            },
            {
              id: "hs-3",
              text: "Chỉ làm việc tốt khi có Huynh trưởng chấm điểm thi đua",
            },
          ],
          correctOptionId: "hs-1",
          explanation:
            "Hy sinh đích thực xuất phát từ lòng yêu mến Chúa và cha mẹ trong niềm vui đơn sơ.",
        },
      },
    ],
  },
  {
    id: "les-sang-tao-troi-dat",
    unitId: "unit-sang-the",
    ownerOrgId: null,
    slug: "thien-chua-sang-tao-troi-dat",
    title: "Bài 5: Thiên Chúa Sáng Tạo Trời Đất Muôn Vật",
    summary:
      "Mở đầu Sách Sáng Thế: Thiên Chúa dựng nên vũ trụ tốt đẹp bằng Lời quyền năng và tình yêu thương.",
    division: "thieu_nhi",
    xpReward: 30,
    estimatedMinutes: 7,
    memorizeText:
      "Lúc khởi đầu, Thiên Chúa sáng tạo trời đất.",
    memorizeSource: "Sách Sáng Thế 1,1",
    status: "published",
    reviewedByName: "Lm. Phêrô Lê Hoàng Nam",
    steps: [
      {
        id: "step-st-1",
        stepType: "video",
        title: "Video hoạt họa Kinh Thánh: Khởi đầu muôn vật (Sáng Thế 1)",
        video: {
          id: "vid-st-1",
          title: "Công trình Sáng Tạo trong Sách Sáng Thế",
          provider: "youtube",
          providerVideoId: "M7lc1UVf-VE",
          startSeconds: 10,
          durationSeconds: 240,
          isAiGenerated: true,
          isKidSafe: true,
          sourceChannel: "Kinh Thánh Hoạt Họa Việt Ngữ (Mẫu Demo)",
        },
        contentParagraphs: [
          "Trình thuật Sáng Thế 1 không nhằm viết một cuốn sách vật lý thiên văn, nhưng mặcải chân lý đức tin nền tảng: Một mình Thiên Chúa là Đấng dựng nên muôn vật từ hư không vì yêu thương.",
          "Điệp khúc «Thiên Chúa thấy thế là tốt đẹp» vang lên nhiều lần cho thấy thế giới thụ tạo mang dấu ấn sự thiện hảo của Ngài.",
        ],
      },
      {
        id: "step-st-2",
        stepType: "fill_blank",
        title: "Câu hỏi 1: Câu mở đầu Kinh Thánh",
        question: {
          prompt: "Điền từ chính xác mở đầu Sách Sáng Thế (St 1,1):",
          sentenceWithBlank: "Lúc khởi đầu, Thiên Chúa ___ trời đất.",
          acceptedAnswers: ["sáng tạo"],
          wordBank: ["sáng tạo", "sửa chữa", "tìm thấy", "quan sát"],
          explanation:
            "Thiên Chúa sáng tạo (bara) nghĩa là dựng nên từ hư không bằng quyền năng tuyệt đối của Ngài.",
          scriptureRef: "St 1,1",
        },
      },
      {
        id: "step-st-3",
        stepType: "multiple_choice",
        title: "Câu hỏi 2: Ý nghĩa Ngày Thứ Bảy",
        question: {
          prompt:
            "Trong trình thuật Sáng Thế, việc Thiên Chúa «nghỉ ngơi» và thánh hóa ngày thứ bảy dạy chúng ta điều gì?",
          options: [
            {
              id: "st-a",
              text: "Con người được mời gọi dành ngày của Chúa để thờ phượng Thiên Chúa, tạ ơn và nghỉ ngơi lành mạnh",
            },
            {
              id: "st-b",
              text: "Thiên Chúa bị mệt mỏi và không còn quan phòng thế giới nữa",
            },
            {
              id: "st-c",
              text: "Con người không cần làm việc trong sáu ngày còn lại",
            },
          ],
          correctOptionId: "st-a",
          explanation:
            "Ngày Sabát (và Chúa Nhật đối với Kitô hữu sau Phục Sinh) hướng toàn bộ công trình sáng tạo về việc tôn thờ Thiên Chúa (GLHTCG 345-348).",
          scriptureRef: "St 2,2-3",
        },
      },
    ],
  },
  {
    id: "les-con-nguoi-hinh-anh-chua",
    unitId: "unit-sang-the",
    ownerOrgId: null,
    slug: "con-nguoi-hinh-anh-thien-chua",
    title: "Bài 6: Con Người – Hình Ảnh Cao Quý Của Thiên Chúa",
    summary:
      "Vì sao mỗi người đều có phẩm giá vô giá và được trao trách nhiệm chăm sóc ngôi nhà chung Trái Đất?",
    division: "thieu_nhi",
    xpReward: 30,
    estimatedMinutes: 6,
    memorizeText:
      "Thiên Chúa sáng tạo con người theo hình ảnh mình, Thiên Chúa sáng tạo con người theo hình ảnh Thiên Chúa.",
    memorizeSource: "Sách Sáng Thế 1,27",
    status: "published",
    reviewedByName: "Lm. Phêrô Lê Hoàng Nam",
    steps: [
      {
        id: "step-cn-1",
        stepType: "reading",
        title: "Đỉnh cao của công trình sáng tạo hữu hình",
        contentParagraphs: [
          "Khác với cỏ cây và muông thú, con người được dựng nên «theo hình ảnh và giống như Thiên Chúa» (St 1,26): có trí khôn để nhận biết sự thật, có tự do và trái tim để yêu thương hiệp thông với Chúa và với nhau.",
          "Chúa trao cho con người «trông coi và canh tác» vườn Địa Đàng (St 2,15) — nghĩa là làm người quản lý có trách nhiệm, bảo vệ thiên nhiên chứ không tàn phá.",
        ],
        highlightQuote: {
          text: "Thiên Chúa sáng tạo con người theo hình ảnh Thiên Chúa, Người sáng tạo họ có nam có nữ.",
          source: "St 1,27",
        },
      },
      {
        id: "step-cn-2",
        stepType: "true_false",
        title: "Câu hỏi 1: Phẩm giá mọi người",
        question: {
          prompt:
            "Vì mọi người đều được dựng nên theo hình ảnh Thiên Chúa, chúng ta phải tôn trọng mọi bạn bè, không được chế giễu hay bắt nạt ai. Đúng hay Sai?",
          correctBoolean: true,
          explanation:
            "Đúng! Mỗi con người đều mang hình ảnh Thiên Chúa và được Chúa Kitô yêu thương cứu chuộc (GLHTCG 1700).",
          scriptureRef: "GLHTCG 1700",
        },
      },
      {
        id: "step-cn-3",
        stepType: "multiple_choice",
        title: "Câu hỏi 2: Trách nhiệm với môi trường",
        question: {
          prompt:
            "Theo Sách Sáng Thế (St 2,15), thái độ đúng đắn của người Kitô hữu đối với thiên nhiên là gì?",
          options: [
            {
              id: "cn-a",
              text: "Trân trọng, giữ gìn vệ sinh và bảo vệ môi trường như ngôi nhà chung Chúa trao",
            },
            {
              id: "cn-b",
              text: "Xả rác tùy ý vì thiên nhiên chỉ là vật vô tri",
            },
            {
              id: "cn-c",
              text: "Thờ lạy mặt trời và cây cối ngang hàng với Đấng Tạo Hóa",
            },
          ],
          correctOptionId: "cn-a",
          explanation:
            "Thiên nhiên không phải thần linh để thờ lạy, cũng không phải đồ vật để phá hoại, mà là hồng ân Chúa trao để con người chăm sóc cho thế hệ hôm nay và mai sau.",
          scriptureRef: "St 2,15",
        },
      },
    ],
  },
  // Bài giảng riêng của một Giáo xứ đang ở trạng thái chờ duyệt trong CMS
  {
    id: "les-chua-nhat-chua-chien-lanh",
    unitId: null,
    ownerOrgId: "org-gx-tan-binh",
    slug: "bai-giang-gx-chua-chien-lanh",
    title: "Bài Giảng Xứ Đoàn: Chúa Giêsu Là Mục Tử Nhân Lành",
    summary:
      "Bài sinh hoạt Chúa Nhật IV Phục Sinh dành riêng cho Xứ đoàn Kitô Vua – Giáo xứ Tân Bình.",
    division: "au_nhi",
    xpReward: 20,
    estimatedMinutes: 6,
    memorizeText: "Chiên của Tôi thì nghe tiếng Tôi; Tôi biết chúng và chúng theo Tôi.",
    memorizeSource: "Ga 10,27",
    status: "in_review",
    steps: [
      {
        id: "step-ccl-1",
        stepType: "reading",
        title: "Tiếng gọi của Vị Mục Tử Nhân Lành",
        contentParagraphs: [
          "Chúa Giêsu gọi từng tên Thánh và tên gọi của mỗi em trong Xứ đoàn Kitô Vua.",
        ],
      },
    ],
  },
];

export const SEED_LEARNING_PATHS: LearningPathItem[] = [
  {
    id: "path-gap-go-thanh-the",
    slug: "gap-go-chua-giesu-thanh-the",
    title: "Lộ trình 1: Kinh Nguyện & Gặp Gỡ Chúa Giêsu Thánh Thể",
    description:
      "Nền tảng đức tin và linh đạo Thiếu Nhi Thánh Thể dành cho Chiên Con & Ấu Nhi: làm Dấu Thánh Giá, Kinh Lạy Cha, Bí tích Thánh Thể và 4 khẩu hiệu vàng.",
    division: "au_nhi",
    accent: "gold",
    units: [
      {
        id: "unit-gap-go-chua",
        pathId: "path-gap-go-thanh-the",
        title: "Chặng 1: Trò Chuyện Với Chúa Mỗi Ngày",
        subtitle: "Từ Dấu Thánh Giá, Kinh Lạy Cha đến Bí tích Thánh Thể",
        bibleReference: "Mt 6,9-13 · Ga 6,51",
        lessonSlugs: [
          "dau-thanh-gia-dau-chi-nguoi-kito-huu",
          "kinh-lay-cha-loi-kinh-chua-giesu-day",
          "bi-tich-thanh-the-chua-giesu-o-cung-chung-em",
        ],
      },
      {
        id: "unit-linh-dao-tntt",
        pathId: "path-gap-go-thanh-the",
        title: "Chặng 2: Sống Ngày Thánh Thể",
        subtitle: "Thực hành 4 khẩu hiệu của đoàn sinh TNTT",
        bibleReference: "1 Tx 5,16-18",
        lessonSlugs: ["cau-nguyen-ruoc-le-hy-sinh-lam-viec-tong-do"],
      },
    ],
  },
  {
    id: "path-kinh-thanh-cuu-uoc",
    slug: "hanh-trinh-kinh-thanh-sang-the",
    title: "Lộ trình 2: Hành Trình Kinh Thánh – Công Trình Sáng Tạo",
    description:
      "Khám phá Sách Sáng Thế qua hoạt họa và câu hỏi suy niệm: Vũ trụ muôn loài và phẩm giá cao quý của con người.",
    division: "thieu_nhi",
    accent: "sky",
    units: [
      {
        id: "unit-sang-the",
        pathId: "path-kinh-thanh-cuu-uoc",
        title: "Chặng 1: Khởi Đầu Muôn Vật (Sáng Thế 1–2)",
        subtitle: "Thiên Chúa sáng tạo trời đất và con người giống hình ảnh Ngài",
        bibleReference: "St 1,1 – 2,15",
        lessonSlugs: [
          "thien-chua-sang-tao-troi-dat",
          "con-nguoi-hinh-anh-thien-chua",
        ],
      },
    ],
  },
];

export const SEED_PARISHES: ParishOrgItem[] = [
  {
    id: "org-gx-tan-binh",
    slug: "gx-tan-binh-kito-vua",
    parishName: "Giáo xứ Tân Bình",
    chapterName: "Xứ đoàn Kitô Vua",
    dioceseName: "Tổng Giáo phận TP. Hồ Chí Minh",
    province: "TP. Hồ Chí Minh",
    isVerified: true,
    studentCount: 312,
    classCount: 9,
  },
  {
    id: "org-gx-chinh-toa-dn",
    slug: "gx-chinh-toa-teresa",
    parishName: "Giáo xứ Chính Tòa",
    chapterName: "Xứ đoàn Têrêsa Hài Đồng Giêsu",
    dioceseName: "Giáo phận Đà Nẵng",
    province: "Đà Nẵng",
    isVerified: true,
    studentCount: 245,
    classCount: 7,
  },
  {
    id: "org-gx-thai-ha",
    slug: "gx-thai-ha-gerardo",
    parishName: "Giáo xứ Thái Hà",
    chapterName: "Xứ đoàn Thánh Giêrađô",
    dioceseName: "Tổng Giáo phận Hà Nội",
    province: "Hà Nội",
    isVerified: true,
    studentCount: 280,
    classCount: 8,
  },
];

export const SEED_PARISH_CLASSES: ParishClassItem[] = [
  {
    id: "cls-an2-gxtb",
    orgId: "org-gx-tan-binh",
    code: "AN2-GXTB",
    name: "Lớp Ấu Nhi 2 – Đôi Cánh Thánh Tôma",
    division: "au_nhi",
    academicYear: "2026 – 2027",
    scheduleNote: "Chúa Nhật · 07:30 Thánh Lễ Thiếu Nhi · 08:45 Học Giáo Lý (Phòng B2)",
    catechistName: "Trưởng Maria Nguyễn Ngọc Lan & Trưởng Phêrô Vũ Minh Khoa",
    students: [
      {
        id: "stu-1",
        saintName: "Têrêsa",
        fullName: "Nguyễn Ngọc Minh Châu",
        studentCode: "AN2-001",
        pinDemo: "1410",
        xpTotal: 95,
        streakDays: 6,
        completedLessonSlugs: [
          "dau-thanh-gia-dau-chi-nguoi-kito-huu",
          "kinh-lay-cha-loi-kinh-chua-giesu-day",
          "bi-tich-thanh-the-chua-giesu-o-cung-chung-em",
        ],
        parentConsented: true,
        averageScore: 96,
      },
      {
        id: "stu-2",
        saintName: "Đaminh Saviô",
        fullName: "Trần Gia Bảo",
        studentCode: "AN2-002",
        pinDemo: "2508",
        xpTotal: 70,
        streakDays: 3,
        completedLessonSlugs: [
          "dau-thanh-gia-dau-chi-nguoi-kito-huu",
          "kinh-lay-cha-loi-kinh-chua-giesu-day",
        ],
        parentConsented: true,
        averageScore: 88,
      },
      {
        id: "stu-3",
        saintName: "Phanxicô Xaviê",
        fullName: "Lê Hoàng Phúc",
        studentCode: "AN2-003",
        pinDemo: "0312",
        xpTotal: 25,
        streakDays: 1,
        completedLessonSlugs: ["dau-thanh-gia-dau-chi-nguoi-kito-huu"],
        parentConsented: true,
        averageScore: 80,
      },
      {
        id: "stu-4",
        saintName: "Anna",
        fullName: "Phạm Hà My",
        studentCode: "AN2-004",
        pinDemo: "1903",
        xpTotal: 0,
        streakDays: 0,
        completedLessonSlugs: [],
        parentConsented: false,
        averageScore: 0,
      },
    ],
    assignments: [
      {
        id: "asg-1",
        classId: "cls-an2-gxtb",
        lessonSlug: "kinh-lay-cha-loi-kinh-chua-giesu-day",
        title: "Ôn bài tuần 4: Kinh Lạy Cha & Bảy lời cầu nguyện",
        dueLabel: "Hạn: Thứ Bảy tuần này (20:00)",
        catechistNote:
          "Các em xem hết video hoạt họa và làm 2 câu hỏi ôn tập cùng ba mẹ trước Chúa Nhật nhé!",
        completedCount: 2,
        totalStudents: 4,
      },
      {
        id: "asg-2",
        classId: "cls-an2-gxtb",
        lessonSlug: "bi-tich-thanh-the-chua-giesu-o-cung-chung-em",
        title: "Chuẩn bị Chúa Nhật tới: Bí Tích Thánh Thể",
        dueLabel: "Hạn: Chúa Nhật tới (07:00)",
        catechistNote:
          "Các em đọc trước câu Lời Chúa Ga 6,51 để đầu giờ lớp mình đố vui có thưởng.",
        completedCount: 1,
        totalStudents: 4,
      },
    ],
  },
  {
    id: "cls-tn1-gxtb",
    orgId: "org-gx-tan-binh",
    code: "TN1-GXTB",
    name: "Lớp Thiếu Nhi 1 – Ánh Sáng Lời Chúa",
    division: "thieu_nhi",
    academicYear: "2026 – 2027",
    scheduleNote: "Chúa Nhật · 08:45 Học Giáo Lý Kinh Thánh (Phòng C1)",
    catechistName: "Trưởng Giuse Đặng Quốc Huy",
    students: [
      {
        id: "stu-5",
        saintName: "Phaolô",
        fullName: "Võ Minh Khôi",
        studentCode: "TN1-001",
        pinDemo: "2906",
        xpTotal: 65,
        streakDays: 4,
        completedLessonSlugs: [
          "thien-chua-sang-tao-troi-dat",
          "con-nguoi-hinh-anh-thien-chua",
        ],
        parentConsented: true,
        averageScore: 95,
      },
      {
        id: "stu-6",
        saintName: "Cecilia",
        fullName: "Hoàng Thanh Trúc",
        studentCode: "TN1-002",
        pinDemo: "2211",
        xpTotal: 30,
        streakDays: 2,
        completedLessonSlugs: ["thien-chua-sang-tao-troi-dat"],
        parentConsented: true,
        averageScore: 90,
      },
    ],
    assignments: [
      {
        id: "asg-3",
        classId: "cls-tn1-gxtb",
        lessonSlug: "thien-chua-sang-tao-troi-dat",
        title: "Bài tập Kinh Thánh 1: Trình thuật Sáng Tạo (St 1)",
        dueLabel: "Hạn: Chúa Nhật tuần này",
        catechistNote: "Xem video và nắm ý nghĩa thần học của ngày thứ bảy.",
        completedCount: 2,
        totalStudents: 2,
      },
    ],
  },
  {
    id: "cls-cc1-dn",
    orgId: "org-gx-chinh-toa-dn",
    code: "CC1-CTDN",
    name: "Lớp Chiên Con 1 – Thiên Thần Nhỏ",
    division: "chien_con",
    academicYear: "2026 – 2027",
    scheduleNote: "Chúa Nhật · 08:30 Sinh hoạt & Học làm Dấu (Nhà Mục Vụ)",
    catechistName: "Trưởng Têrêsa Phan Mỹ Linh",
    students: [
      {
        id: "stu-7",
        saintName: "Micaen",
        fullName: "Ngô Thiên Ân",
        studentCode: "CC1-001",
        pinDemo: "2909",
        xpTotal: 25,
        streakDays: 2,
        completedLessonSlugs: ["dau-thanh-gia-dau-chi-nguoi-kito-huu"],
        parentConsented: true,
        averageScore: 100,
      },
    ],
    assignments: [
      {
        id: "asg-4",
        classId: "cls-cc1-dn",
        lessonSlug: "dau-thanh-gia-dau-chi-nguoi-kito-huu",
        title: "Tập làm Dấu Thánh Giá cùng Ba Mẹ",
        dueLabel: "Hằng ngày trong tuần",
        catechistNote: "Nhờ quý Phụ huynh mở nút Đọc to trong bài học để bé nghe và làm theo.",
        completedCount: 1,
        totalStudents: 1,
      },
    ],
  },
];

export function findLessonBySlug(slug: string): LessonItem | undefined {
  return SEED_LESSONS.find((l) => l.slug === slug);
}

export function getPublishedLessons(): LessonItem[] {
  return SEED_LESSONS.filter((l) => l.status === "published");
}
