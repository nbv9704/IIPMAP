"use client"

const CUSTOMER_CARDS = [
  {
    title: "Nhà đầu tư",
    services: [
      "Xúc tiến đầu tư",
      "Hỗ trợ pháp lý",
      "Hợp tác đầu tư và hỗ trợ thu xếp vốn",
    ],
    image:
      "https://vimf.vn/wp-content/uploads/2022/01/270618_kcn.jpg",
    overlay: true,
    size: "large" as const,
  },
  {
    title: "Khu công nghiệp",
    services: [],
    image:
      "https://dulongip.vn/wp-content/uploads/2024/01/cac-khu-cong-nghiep-duoc-khuyen-khich-chuyen-sang-loai-hinh-khu-cong-nghiep-chuyen-nganh.jpg",
    overlay: false,
    size: "small" as const,
  },
  {
    title: "Nhà xưởng",
    services: [],
    image:
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2024/1/19/1294732/Ban-Quan-Ly-Khu-Cong.jpg",
    overlay: false,
    size: "small" as const,
  },
]

const CustomersSection = () => {
  return (
    <section className="about-customers-section">
      <div className="customers-content">
        <h2 className="section-title">Khách hàng</h2>

        <div className="customers-gallery">
          {CUSTOMER_CARDS.map((card, idx) => (
            <div
              key={idx}
              className={`customer-card ${card.overlay ? "has-overlay" : ""} ${card.size === "large" ? "card-large" : "card-small"}`}
            >
              <div
                className="card-image"
                style={{ backgroundImage: `url(${card.image})` }}
                aria-hidden="true"
              />

              {card.overlay && (
                <div className="card-overlay">
                  <h3>{card.title}</h3>
                  <ul className="service-list">
                    {card.services.map((service, i) => (
                      <li key={i}>{service}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CustomersSection
