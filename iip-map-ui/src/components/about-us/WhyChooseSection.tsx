"use client"

const WhyChooseSection = () => {
  return (
    <section className="about-why-section">
      <div className="why-content">
        <h2 className="section-title">Tại sao nên chọn IIP</h2>
        
        <div className="why-grid">
          {/* Row 1 */}
          <div className="why-circle circle-1">
            <div className="circle-content">
              <h3>Tiết kiệm<br/>chi phí</h3>
            </div>
          </div>
          
          <div className="why-circle circle-2">
            <div className="circle-content">
              <h3>Quảng bá<br/>thương hiệu</h3>
            </div>
          </div>
          
          <div className="why-circle circle-3">
            <div className="circle-content">
              <h3>Kết nối<br/>khu công nghiệp</h3>
            </div>
          </div>
          
          {/* Row 2 */}
          <div className="why-circle circle-4">
            <div className="circle-content">
              <h3>Bảo mật<br/>cao</h3>
            </div>
          </div>
          
          <div className="why-circle circle-5">
            <div className="circle-content">
              <h3>Nền tảng<br/>dữ liệu số</h3>
            </div>
          </div>
          
          <div className="why-circle circle-6">
            <div className="circle-content">
              <h3>Hợp tác<br/>lâu dài</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection
