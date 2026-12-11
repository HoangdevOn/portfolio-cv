// Nội dung đã chốt — AI Growth & Case-Study Agent.
// Phần analyses: viết theo brief — ngôi thứ nhất ("tôi"), giọng trực diện,
// dựa trên sự thật CV (vai trò, kênh, kỹ năng, quy trình 5 bước, FAQ).
// KHÔNG bịa số liệu; chỗ nào minh họa thì ghi "(Sample)" cuối bullet.

import type { AgentAnalysis, AgentDataset } from '../lib/types';

export const AGENT: {
  heading: string;
  badge: string;
  h2: string;
  intro: string;
  stats: string[];
  consoleHeader: { title: string; sub: string; status: string };
  note: string;
  sampleQuestion: string;
  quickTries: string[];
  scanSteps: string[];
  scanDone: string;
  layerTitles: string[];
  resultFooter: string;
  datasets: AgentDataset[];
  analyses: Record<string, AgentAnalysis>;
} = {
  heading: 'AI Growth & Case-Study Agent',
  badge: 'Live demo',
  h2: 'Đừng chỉ đọc CV. Hãy để AI copilot phân tích cách tôi làm việc.',
  intro:
    'Chọn một giai đoạn kinh nghiệm hoặc một kênh — agent sẽ phân tích thẳng thắn điểm mạnh, điểm cần hoàn thiện, và workflow AI có thể triển khai ngay trong 30 ngày đầu.',
  stats: ['10 bộ dữ liệu CV', '3 lớp phân tích', '30 ngày workflow AI'],
  consoleHeader: {
    title: 'growth-agent / hồ sơ Vũ Đình Hoàng',
    sub: 'Dữ liệu CV • Phân tích tại chỗ',
    status: 'Sẵn sàng',
  },
  note: 'Mỗi lựa chọn được phân tích theo 3 lớp: điểm sáng → dư địa phát triển → workflow AI 30 ngày.',
  sampleQuestion:
    'Phân tích Dream Sky — điểm mạnh, dư địa phát triển và workflow AI trong 30 ngày đầu.',
  quickTries: ['KG Fashion', 'Paid Ads', 'Shopee / TikTok Shop', 'Zalo OA Data'],
  scanSteps: [
    'Quét dữ liệu CV',
    'Đối chiếu kênh & chỉ số',
    'Tổng hợp điểm mạnh',
    'Đề xuất workflow AI',
  ],
  scanDone: 'Hoàn tất — dựa trên dữ liệu CV của Hoàng',
  layerTitles: [
    'Proven Strengths / Điểm sáng thực thi',
    'Growth Reframing / Chuyển hóa điểm chưa tối ưu thành dư địa phát triển',
    'AI Workflow — 30 ngày đầu / Đề xuất kịch bản AI Agent áp dụng thực tế',
  ],
  resultFooter: 'Kết quả lấy từ dữ liệu CV trên trang này',
  datasets: [
    { id: 'dream-sky', group: 'experience', label: 'Dream Sky', sub: 'Giáo dục • 04/2025 — Nay' },
    { id: 'kg-fashion', group: 'experience', label: 'KG Fashion', sub: 'Thời trang • Trưởng nhóm • 2024–2025' },
    { id: 'thtr', group: 'experience', label: 'TH.TR Fashion', sub: 'Thời trang • 04–07/2024' },
    { id: 'tao-thi', group: 'experience', label: 'Tào Thị', sub: 'Thương mại & Đầu tư • 2023–2024' },
    { id: 'tiger-sugar', group: 'experience', label: 'Tiger Sugar', sub: 'F&B • Social Media • 2023–2024' },
    { id: 'freelance', group: 'experience', label: 'Freelance', sub: 'SME • 04/2023 — Nay' },
    { id: 'paid-ads', group: 'channel', label: 'Paid Ads', sub: 'FB • Google • TikTok • Zalo • E-Com' },
    { id: 'ecommerce', group: 'channel', label: 'E-Commerce', sub: 'Shopee • TikTok Shop' },
    { id: 'zalo-oa', group: 'channel', label: 'Zalo OA Data', sub: 'Cấu trúc data • Chăm sóc khách' },
    { id: 'creative', group: 'channel', label: 'Creative & Content', sub: 'Ấn phẩm • Bao bì • Đa kênh' },
  ],
  analyses: {
    'dream-sky': {
      id: 'dream-sky',
      context: 'Dream Sky — Giáo dục • 04/2025 — Nay',
      strengths: [
        'Tôi nối Facebook/Zalo Ads, ngân sách đa kênh và nghiên cứu phụ huynh/học viên thành một vòng lặp tuyển sinh, đo bằng lead đủ điều kiện chứ không chỉ reach.',
        'Tôi dùng AI Agent cập nhật thuật toán nền tảng để creative và targeting không tụt nhịp sau mỗi đợt thay đổi.',
        'Tôi làm việc theo mùa vụ tuyển sinh: đúng phụ huynh, đúng khu vực, đúng thời điểm.',
      ],
      growth: [
        'Attribution đa chạm đang chuẩn hóa — tôi chưa gán công đúng kênh cho từng lead, nên ngân sách đôi lúc vẫn theo cảm nhận ở điểm chạm cuối.',
        'Lead biến động mạnh theo mùa vụ: tôi cần kịch bản dự phòng cho đợt thấp điểm thay vì chỉ tăng ngân sách.',
      ],
      workflow: [
        'Tuần 1: audit tracking và nguồn lead theo kênh/khu vực, chuẩn hóa định nghĩa lead đủ điều kiện.',
        'Tuần 2: chuẩn hóa template báo cáo tuần, đặt ngưỡng tắt/mở quảng cáo theo CPL.',
        'Tuần 3–4: dựng agent chấm điểm lead theo nguồn/khu vực và gửi báo cáo sáng hằng ngày.',
      ],
    },
    'kg-fashion': {
      id: 'kg-fashion',
      context: 'KG Fashion — Thời trang • Trưởng nhóm • 08/2024 — 03/2025',
      strengths: [
        'Tôi kéo traffic Shopee/TikTok Shop bằng cả Organic lẫn Paid, không phụ thuộc vào một nguồn duy nhất.',
        'Tôi cấu trúc dữ liệu Zalo OA để khách cũ quay lại mua thay vì chỉ chạy tìm khách mới.',
        'Tôi đo lường và tối ưu chi phí sau chiến dịch, phân bổ lại ngân sách theo kênh hiệu quả.',
      ],
      growth: [
        'Tôi cần gắn traffic sàn với đơn hàng cụ thể rõ hơn, tránh trường hợp traffic tăng mà đơn không tăng theo.',
        'Phân đoạn khách OA ở một số nhóm còn thủ công, chưa tự động hoàn toàn theo hành vi mua.',
      ],
      workflow: [
        'Tuần 1: audit traffic theo nguồn và tỉ lệ chuyển đổi thành đơn trên từng sàn.',
        'Tuần 2: chuẩn hóa báo cáo traffic → đơn, đặt ngưỡng ngân sách theo chi phí/đơn.',
        'Tuần 3–4: dựng dashboard một màn hình và phân đoạn OA tự động theo hành vi mua.',
      ],
    },
    thtr: {
      id: 'thtr',
      context: 'TH.TR Fashion — Thời trang • 04–07/2024',
      strengths: [
        'Tôi sáng tạo tài nguyên chiến dịch trọn gói — hình ảnh, nội dung, concept — không tách creative khỏi quảng cáo.',
        'Tôi theo dõi và tối ưu quảng cáo theo tương tác và khách hàng tiềm năng, không dừng ở lượt hiển thị.',
      ],
      growth: [
        'Tôi cần test biến thể creative có hệ thống hơn: mẫu thắng hiện được nhân bản theo cảm nhận nhiều hơn số liệu.',
        'Chưa có quy trình lưu trữ concept theo mùa, nên ý tưởng tốt khó tái dùng cho đợt sau.',
      ],
      workflow: [
        'Tuần 1: audit creative đang chạy, phân loại theo thông điệp và chỉ số tương tác.',
        'Tuần 2: dựng quy trình test A/B biến thể với ngưỡng dừng rõ ràng.',
        'Tuần 3–4: agent tạo biến thể nhanh, đo tương tác thật rồi mới nhân bản mẫu thắng.',
      ],
    },
    'tao-thi': {
      id: 'tao-thi',
      context: 'Tào Thị — Thương mại & Đầu tư • 08/2023 — 03/2024',
      strengths: [
        'Tôi hoạch định nội dung đa kênh và phát triển đa định dạng — blog, video, hình ảnh — một thông điệp, nhiều điểm chạm.',
        'Tôi thiết kế ấn phẩm và bao bì gắn với sản phẩm thật, rồi đo chỉ số sàn TMĐT để biết nội dung có bán được hàng không.',
      ],
      growth: [
        'Tôi cần gắn chặt hơn giữa nội dung và chỉ số bán: nhiều bài tốt về hình ảnh nhưng chưa chứng minh được đóng góp vào đơn hàng.',
        'Quy trình sản xuất nội dung đa định dạng còn tốn thời gian thủ công ở khâu biên tập.',
      ],
      workflow: [
        'Tuần 1: audit nội dung theo định dạng và chỉ số sàn tương ứng.',
        'Tuần 2: chuẩn hóa template brief nội dung gắn KPI bán hàng.',
        'Tuần 3–4: agent hỗ trợ biên tập biến thể và tổng hợp báo cáo nội dung → doanh thu.',
      ],
    },
    'tiger-sugar': {
      id: 'tiger-sugar',
      context: 'Tiger Sugar — F&B • Social Media • 03/2023 — 05/2024',
      strengths: [
        'Tôi quản lý và sáng tạo hình ảnh thương hiệu F&B đồng bộ, giữ nhận diện nhất quán trên từng bài đăng.',
        'Tôi tương tác khách hàng trực tiếp và xây cộng đồng khách quen, không chỉ chạy quảng cáo lấy lượt thích.',
      ],
      growth: [
        'Tôi cần đo được cộng đồng tạo ra bao nhiêu khách quay lại, thay vì chỉ đếm tương tác.',
        'Nội dung theo trend đôi lúc chạy sau nhịp của cộng đồng vì chưa có lịch bắt trend cố định.',
      ],
      workflow: [
        'Tuần 1: audit nội dung và tương tác theo nhóm khách quen/khách mới.',
        'Tuần 2: dựng lịch nội dung theo trend và khung giờ cộng đồng hoạt động mạnh.',
        'Tuần 3–4: agent theo dõi bình luận, gợi ý trả lời nhanh và tổng hợp khách quay lại.',
      ],
    },
    freelance: {
      id: 'freelance',
      context: 'Freelance — SME • 04/2023 — Nay',
      strengths: [
        'Tôi triển khai Digital Marketing cho nhiều SME, linh hoạt theo mục tiêu từng khách hàng thay vì áp một khuôn chung.',
        'Tôi làm trọn vòng — Paid Ads, content, E-Commerce — phù hợp doanh nghiệp nhỏ cần một người lo được nhiều việc.',
      ],
      growth: [
        'Làm nhiều khách cùng lúc khiến quy trình của tôi đôi lúc phụ thuộc vào trí nhớ thay vì checklist chuẩn.',
        'Tôi cần chuẩn hóa gói khởi động cho khách mới để rút ngắn thời gian hiểu ngành và lên kế hoạch.',
      ],
      workflow: [
        'Tuần 1: audit toàn bộ khách đang chạy, chuẩn hóa checklist khởi động dự án.',
        'Tuần 2: dựng template báo cáo chung dùng được cho mọi SME.',
        'Tuần 3–4: agent tự động hóa báo cáo và cảnh báo ngân sách theo từng khách.',
      ],
    },
    'paid-ads': {
      id: 'paid-ads',
      context: 'Paid Ads — FB • Google • TikTok • Zalo • E-Com',
      strengths: [
        'Tôi chạy 5 kênh Ads và quản lý ngân sách đa kênh, phân bổ theo hiệu quả thực tế chứ không chia đều.',
        'Tôi đặt ngưỡng tắt/mở quảng cáo theo số liệu và test creative theo nhóm nhỏ trước khi mở ngân sách.',
        'Tôi đo theo chuyển đổi — CPL, CPA, tỉ lệ lead đủ điều kiện — không dừng ở reach và tương tác.',
      ],
      growth: [
        'Attribution đa chạm là điểm tôi đang nâng cấp: cần chuẩn hóa dữ liệu để biết kênh nào thật sự tạo khách.',
        'Khi chưa có dữ liệu lịch sử, tôi cần KPI học tập rõ ràng hơn cho giai đoạn test đầu.',
      ],
      workflow: [
        'Tuần 1: audit tài khoản 5 kênh, rà soát tracking và định nghĩa chuyển đổi thống nhất.',
        'Tuần 2: chuẩn hóa báo cáo theo kênh và đặt ngưỡng tắt/mở theo CPL/CPA.',
        'Tuần 3–4: agent cảnh báo quảng cáo kém, gợi ý phân bổ ngân sách theo hiệu suất 7 ngày.',
      ],
    },
    ecommerce: {
      id: 'ecommerce',
      context: 'E-Commerce — Shopee • TikTok Shop',
      strengths: [
        'Tôi kéo traffic Shopee/TikTok Shop bằng Organic + Paid đi cùng nhau, giảm phụ thuộc vào quảng cáo trả phí.',
        'Tôi đo lường chỉ số sàn TMĐT và tối ưu chi phí sau chiến dịch thay vì chỉ xem lượt xem sản phẩm.',
      ],
      growth: [
        'Tôi cần gắn traffic với đơn hàng chặt hơn để biết đồng quảng cáo nào thật sự tạo đơn.',
        'Gian hàng và trang sản phẩm đôi lúc chưa được tối ưu cùng nhịp với traffic kéo về.',
      ],
      workflow: [
        'Tuần 1: audit traffic theo nguồn và tỉ lệ chuyển đổi thành đơn trên từng sàn.',
        'Tuần 2: chuẩn hóa báo cáo traffic → đơn và checklist tối ưu gian hàng.',
        'Tuần 3–4: agent theo dõi campaign/voucher sàn và báo cáo đơn theo nguồn hằng ngày.',
      ],
    },
    'zalo-oa': {
      id: 'zalo-oa',
      context: 'Zalo OA Data — Cấu trúc data • Chăm sóc khách',
      strengths: [
        'Tôi phân tích cấu trúc dữ liệu Zalo OA để chăm sóc lại khách cũ, biến dữ liệu thành đơn quay lại.',
        'Tôi phân đoạn khách theo hành vi mua thay vì gửi một nội dung chung cho tất cả.',
      ],
      growth: [
        'Dữ liệu OA ở một số dự án chưa được cấu trúc ngay từ đầu nên việc phân đoạn còn tốn thời gian dọn dẹp.',
        'Tôi cần vòng chăm sóc lại đo được: tỉ lệ khách quay lại theo từng phân đoạn, không chỉ tỉ lệ mở tin.',
      ],
      workflow: [
        'Tuần 1: audit cấu trúc dữ liệu OA và các nhóm khách hiện có.',
        'Tuần 2: chuẩn hóa quy tắc phân đoạn theo hành vi mua.',
        'Tuần 3–4: agent phân đoạn tự động, gửi chăm sóc lại theo nhóm và báo cáo khách quay lại.',
      ],
    },
    creative: {
      id: 'creative',
      context: 'Creative & Content — Ấn phẩm • Bao bì • Đa kênh',
      strengths: [
        'Tôi làm creative gắn với hiệu quả: ấn phẩm, bao bì, hình ảnh thương hiệu đều được đo bằng chỉ số thật.',
        'Tôi phát triển nội dung đa định dạng — blog, video, hình ảnh — từ một thông điệp nhất quán.',
      ],
      growth: [
        'Tôi cần test A/B biến thể creative có số liệu rõ ràng hơn trước khi nhân bản mẫu thắng.',
        'Sáng tạo đôi lúc đi trước dữ liệu: mẫu đẹp nhưng chưa chắc là mẫu bán được.',
      ],
      workflow: [
        'Tuần 1: audit creative theo thông điệp và chỉ số tương tác/chuyển đổi.',
        'Tuần 2: dựng quy trình test A/B biến thể với ngưỡng dừng rõ ràng.',
        'Tuần 3–4: agent tạo biến thể nhanh, đo tương tác thật rồi mới nhân bản mẫu thắng.',
      ],
    },
  },
};
