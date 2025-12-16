// ============================================
// SERVICES DATA
// ============================================
import { Service } from "@/types/service.types";

export const servicesData: Service[] = [
  {
    id: "service-1",
    title: "Tư vấn toàn diện",
    description:
      "Chúng tôi cung cấp dịch vụ Tư vấn toàn diện lập nhà máy, từ đầu tư, cấp phép đến thiết kế và xây dựng. Đảm bảo vận hành hiệu quả thông qua tư vấn về nhân sự, tài chính, thuế và công nghệ bền vững. Mang đến giải pháp chìa khóa trao tay và hỗ trợ lâu dài sau khi nhà máy đi vào hoạt động.",
    tags: ["Vận hành hiệu quả", "Pháp lý & Thuế", "Nhân sự & Công nghệ"],
  },
  {
    id: "service-2",
    title: "Kết nối mối quan hệ cho nhà đầu tư nước ngoài hoặc trong nước",
    description:
      "Chúng tôi sở hữu một mạng lưới kết nối chiến lược toàn diện, bao gồm các cơ quan chính phủ (UBND, Sở/Ngành) và chủ đầu tư các khu công nghiệp/cụm công nghiệp. Mạng lưới này mở rộng đến các tổng thầu thiết kế/thi công nhà xưởng uy tín và các ngân hàng lớn, đảm bảo nguồn vốn và chất lượng dự án. Chúng tôi còn liên kết với các nhà thầu cung cấp dịch vụ chuyên môn như tư vấn luật, thuế, kiểm toán, nhân lực, PCCC và môi trường, cung cấp hỗ trợ toàn diện cho nhà máy.",
    tags: ["Mạng lưới Đối tác", "Chính phủ & Chủ đầu tư", "Chuỗi cung ứng Dịch vụ"],
  },
  {
    id: "service-3",
    title: "Tư vấn M&A, hợp tác đầu tư khu công nghiệp, cụm công nghiệp, nhà xưởng, nhà kho cho thuê",
    description:
      "Chúng tôi chuyên trách phân tích, đánh giá, và định giá các dự án khu công nghiệp, nhà xưởng/kho bãi, đồng thời tư vấn đầy đủ thủ tục pháp lý liên quan đến chuyển nhượng dự án và hợp tác đầu tư. Dịch vụ bao gồm việc truyền thông và tìm kiếm đối tác tiềm năng trên toàn quốc, hỗ trợ khách hàng có nhu cầu M&A hoặc hợp tác đầu tư bất động sản công nghiệp.",
    tags: ["M&A Dự án", "Định giá & Pháp lý", "Hợp tác Đầu tư"],
  },
  {
    id: "service-4",
    title: "Tư vấn cho chủ đầu tư khu công nghiệp, cụm công nghiệp, nhà xưởng, nhà kho cho thuê",
    description:
      "Chúng tôi cung cấp dịch vụ tư vấn phát triển dự án toàn diện cho khu công nghiệp và nhà xưởng, bao gồm nghiên cứu môi trường đầu tư, đánh giá hiệu quả đầu tư, và tư vấn ý tưởng quy hoạch. Dịch vụ mở rộng đến việc xác định chân dung khách hàng, xây dựng hồ sơ truyền thông, chuẩn hóa quy trình cho thuê, và đào tạo kỹ năng chăm sóc khách hàng để tối đa hóa hiệu suất kinh doanh.",
    tags: ["Phát triển Dự án KCN", "Tối ưu Hiệu quả", "Thu hút Khách thuê"],
  },
  {
    id: "service-5",
    title: "Nghiên cứu, khảo sát, đánh giá thị trường cho các nhà đầu tư nước ngoài hoặc trong nước có nhu cầu mở nhà máy sản xuất tại Việt Nam",
    description:
      "Chúng tôi cung cấp dịch vụ tư vấn chuyên sâu về thị trường, bao gồm phân tích diễn biến giá cho thuê đất trong khu công nghiệp trong quá khứ và dự đoán xu hướng giá trong tương lai. Đồng thời, chúng tôi tư vấn về ngành nghề khuyến khích/hạn chế đầu tư tại các địa phương và làm rõ các chính sách hỗ trợ cụ thể từ chính quyền đối với từng dự án.",
    tags: ["Phân tích Thị trường", "Dự báo Giá đất", "Chính sách Đầu tư"],
  },
  {
    id: "service-6",
    title: "Phòng kinh doanh hoạt động độc lập trực thuộc chủ đầu tư",
    description:
      "Chúng tôi giúp xây dựng và vận hành độc lập Phòng Kinh doanh trực thuộc các chủ đầu tư khu công nghiệp, cụm công nghiệp, nhà xưởng và nhà kho, đảm bảo hoạt động kinh doanh chuyên nghiệp. Bên cạnh đó, chúng tôi cung cấp dịch vụ đào tạo chuyên sâu về bất động sản công nghiệp, trang bị kiến thức và kỹ năng cho môi giới, đầu tư và kinh doanh khu công nghiệp hiệu quả.",
    tags: ["Vận hành Phòng KD", "Đào tạo Chuyên sâu", "Kinh doanh Hiệu quả"],
  },
];

export const serviceOptions = [
  "Tư vấn toàn diện",
  "Kết nối mối quan hệ",
  "Tư vấn M&A, hợp tác đầu tư",
  "Tư vấn cho chủ đầu tư",
  "Nghiên cứu, khảo sát thị trường",
  "Phòng kinh doanh độc lập",
  "Tư vấn pháp lý",
  "Tư vấn thuế",
  "Tư vấn nhân sự",
  "Tư vấn tài chính",
  "Khác",
];
