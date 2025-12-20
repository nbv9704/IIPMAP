"use client"

import { useState, useEffect, useRef } from "react"

// Vị trí chính xác đã được điều chỉnh thủ công
const POSITIONS = {
  1: { left: 270, top: 577 },   // Tìm kiếm nhà đầu tư (left)
  2: { left: 464, top: 320 },   // Tư vấn đầu tư (top-left)
  3: { left: 949, top: 318 },   // Cầu nối các bên (top-right)
  4: { left: 1142, top: 579 }   // Cung cấp thông tin (right)
}

const MISSIONS = [
  { 
    id: 1, 
    title: "Tìm kiếm nhà đầu tư", 
    description: "Đối với doanh nghiệp trong nước có nhu cầu cần tài trợ vốn, ngoài việc tư vấn phương án, thủ tục pháp lý, các chuyên gia của IIP VIETNAM còn phải thể hiện vai trò lớn hơn là tìm kiếm nhà đầu tư phù hợp để tham gia vào mỗi thương vụ.",
    position: 1
  },
  { 
    id: 2, 
    title: "Tư vấn đầu tư", 
    description: "Đối với các nhà đầu tư, đặc biệt là Nhà đầu tư nước ngoài, vai trò của IIP VIETNAM thể hiện rất rõ thông qua việc tư vấn về môi trường đầu tư, rủi ro đầu tư, quy định đầu tư, ưu đãi đầu tư, chính sách thuế xuất nhập khẩu tại nước sở tại cũng như đưa ra một loạt danh sách các KCN/CCN đáp ứng yêu cầu để các Nhà đầu tư nước ngoài có thể tự do lựa chọn..",
    position: 2
  },
  { 
    id: 3, 
    title: "Cầu nối các bên", 
    description: "Có thể nói IIP VIETNAM là cầu nối giữa hai đầu thuê - cho thuê, chuyển nhượng - nhận chuyển nhượng, dung hòa, hỗ trợ và thúc đẩy quá trình hai bên tìm hiểu lẫn nhau và ra quyết định đầu tư. Chúng tôi vẫn thường ví von rằng, các chuyên gia của IIP VIETNAM là những “ông Tơ, bà Nguyệt”, se duyên cho các doanh nghiệp Việt Nam và nhà đầu tư nước ngoài..",
    position: 3
  },
  { 
    id: 4, 
    title: "Cung cấp thông tin", 
    description: "Là nguồn thông tin tổng quát, đa dạng và minh bạch về lĩnh vực bất động sản công nghiệp Việt Nam: Thông tin các dự án khu công nghiệp, cụm công nghiệp đang kêu gọi đầu tư, thông tin quy hoạch các khu công nghiệp, giá thuê đất, thuê nhà xưởng các khu công nghiệp, cụm công nghiệp, tỷ lệ lấp đầy, các lĩnh vực thu hút đầu tư của các khu công nghiệp, cụm công nghiệp....",
    position: 4
  }
]

// Thông số hình ELIP (không phải hình tròn!)
// Từ SCSS: width=928px, height=985px, left=256px, top=260px, border=3px
const ELLIPSE_CENTER_X = 720      // 256 + 928/2
const ELLIPSE_CENTER_Y = 752.5    // 260 + 985/2
const ELLIPSE_RX = 461            // (928 - 6) / 2 - bán kính ngang
const ELLIPSE_RY = 489.5          // (985 - 6) / 2 - bán kính dọc
const DOT_SIZE = 28

const MissionSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const dotRef = useRef<HTMLDivElement>(null)
  
  // Hàm tính góc từ vị trí x, y trên ellipse
  const getAngleFromPosition = (x: number, y: number) => {
    const dx = x - ELLIPSE_CENTER_X + DOT_SIZE / 2 // Tâm của dot
    const dy = y - ELLIPSE_CENTER_Y + DOT_SIZE / 2
    let angle = Math.atan2(dy / ELLIPSE_RY, dx / ELLIPSE_RX) * 180 / Math.PI
    if (angle < 0) angle += 360
    return angle
  }
  
  // Tính góc cho mỗi vị trí
  const angles = {
    1: getAngleFromPosition(POSITIONS[1].left, POSITIONS[1].top),
    2: getAngleFromPosition(POSITIONS[2].left, POSITIONS[2].top),
    3: getAngleFromPosition(POSITIONS[3].left, POSITIONS[3].top),
    4: getAngleFromPosition(POSITIONS[4].left, POSITIONS[4].top)
  }
  
  // Hàm tính vị trí từ góc trên ellipse
  const getPositionFromAngle = (angle: number) => {
    const radian = (angle * Math.PI) / 180
    return {
      left: ELLIPSE_CENTER_X + ELLIPSE_RX * Math.cos(radian) - DOT_SIZE / 2,
      top: ELLIPSE_CENTER_Y + ELLIPSE_RY * Math.sin(radian) - DOT_SIZE / 2
    }
  }
  
  // Hàm animate theo đường cong
  const animateAlongCircle = (fromPos: number, toPos: number, duration: number, direction: 'clockwise' | 'counterclockwise') => {
    if (!dotRef.current) return
    
    setIsAnimating(true)
    const startTime = Date.now()
    let animationFrameId: number
    
    const fromAngle = angles[fromPos as keyof typeof angles]
    const toAngle = angles[toPos as keyof typeof angles]
    
    // Tính góc di chuyển theo hướng chỉ định
    let angleDiff = toAngle - fromAngle
    
    if (direction === 'counterclockwise') {
      // Đi ngược chiều kim đồng hồ
      if (angleDiff > 0) angleDiff -= 360
    } else {
      // Đi theo chiều kim đồng hồ
      if (angleDiff < 0) angleDiff += 360
    }
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Easing function mượt hơn (cubic ease-in-out)
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2
      
      // Dừng animation sớm hơn một chút để tránh rung
      if (progress >= 0.98) {
        // Set vị trí cuối cùng chính xác
        if (dotRef.current) {
          const finalPos = POSITIONS[toPos as keyof typeof POSITIONS]
          dotRef.current.style.left = `${finalPos.left}px`
          dotRef.current.style.top = `${finalPos.top}px`
        }
        setIsAnimating(false)
        return
      }
      
      const currentAngle = fromAngle + angleDiff * eased
      const pos = getPositionFromAngle(currentAngle)
      
      if (dotRef.current) {
        // Làm tròn để tránh sub-pixel rendering
        dotRef.current.style.left = `${Math.round(pos.left * 10) / 10}px`
        dotRef.current.style.top = `${Math.round(pos.top * 10) / 10}px`
      }
      
      animationFrameId = requestAnimationFrame(animate)
    }
    
    animationFrameId = requestAnimationFrame(animate)
  }
  
  const handlePrev = () => {
    if (isAnimating) return
    const prevIndex = currentIndex === 0 ? MISSIONS.length - 1 : currentIndex - 1
    const fromPos = MISSIONS[currentIndex].position
    const toPos = MISSIONS[prevIndex].position
    // Prev = đi ngược chiều kim đồng hồ
    animateAlongCircle(fromPos, toPos, 500, 'counterclockwise')
    setCurrentIndex(prevIndex)
  }
  
  const handleNext = () => {
    if (isAnimating) return
    const nextIndex = currentIndex === MISSIONS.length - 1 ? 0 : currentIndex + 1
    const fromPos = MISSIONS[currentIndex].position
    const toPos = MISSIONS[nextIndex].position
    // Next = đi theo chiều kim đồng hồ
    animateAlongCircle(fromPos, toPos, 500, 'clockwise')
    setCurrentIndex(nextIndex)
  }
  
  // Set vị trí ban đầu
  useEffect(() => {
    if (dotRef.current) {
      const pos = POSITIONS[MISSIONS[currentIndex].position as keyof typeof POSITIONS]
      dotRef.current.style.left = `${pos.left}px`
      dotRef.current.style.top = `${pos.top}px`
    }
  }, [])
  
  const currentMission = MISSIONS[currentIndex]
  
  return (
    <section className="about-mission-section">
      <h2 className="section-title">Sứ mệnh</h2>
      <div className="mission-content">
        {/* Title */}
        <h3 className="mission-heading">{currentMission.title}</h3>
        
        {/* Description */}
        <p className="mission-description">
          {currentMission.description}
        </p>
        
        {/* Large circle with border */}
        <div className="mission-circle"></div>
        
        {/* Active dot indicator */}
        <div ref={dotRef} className="mission-dot"></div>
        
        {/* SVG container for curved text - ALL PATHS CENTERED */}
        <div className="mission-arc-container">
          <svg viewBox="0 0 1440 778" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <defs>
              {/* Updated paths from SVG Path Editor */}
              {/* Circle reference: M 256 792.5 A 464 464 0 1 1 1184 792.5 A 464 464 0 1 1 256 792.5 */}
              
              {/* Path 1: Tìm kiếm nhà đầu tư */}
              <path 
                id="path1" 
                d="M 245 700 A 200 200 1 0 1 305 520"
                fill="none"
              />
              
              {/* Path 2: Tư vấn đầu tư */}
              <path 
                id="path2" 
                d="M 400 405 A 200 200 0 0 1 540 305" 
                fill="none"
              />
              
              {/* Path 3: Cầu nối các bên */}
              <path 
                id="path3" 
                d="M 920 312 A 200 200 0 0 1 1025 380" 
                fill="none"
              />
              
              {/* Path 4: Cung cấp thông tin */}
              <path 
                id="path4" 
                d="M 1150 531 A 200 200 0 0 1 1200 690" 
                fill="none"
              />
            </defs>
            
            {/* Curved text labels */}
            <text fill="white" fontSize="15" fontFamily="Montserrat, sans-serif" fontWeight="600" opacity="0.9">
              <textPath href="#path1" startOffset="50%" textAnchor="middle">
                Tìm kiếm nhà đầu tư
              </textPath>
            </text>
            
            <text fill="white" fontSize="15" fontFamily="Montserrat, sans-serif" fontWeight="600" opacity="0.9">
              <textPath href="#path2" startOffset="50%" textAnchor="middle">
                Tư vấn đầu tư
              </textPath>
            </text>
            
            <text fill="white" fontSize="15" fontFamily="Montserrat, sans-serif" fontWeight="600" opacity="0.9">
              <textPath href="#path3" startOffset="50%" textAnchor="middle">
                Cầu nối các bên
              </textPath>
            </text>
            
            <text fill="white" fontSize="15" fontFamily="Montserrat, sans-serif" fontWeight="600" opacity="0.9">
              <textPath href="#path4" startOffset="50%" textAnchor="middle">
                Cung cấp thông tin
              </textPath>
            </text>
          </svg>
        </div>
        
        {/* Navigation buttons */}
        <button 
          className="mission-nav-btn mission-nav-prev" 
          onClick={handlePrev}
          aria-label="Previous mission"
        >
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M7 1L1 5.5L7 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        
        <button 
          className="mission-nav-btn mission-nav-next" 
          onClick={handleNext}
          aria-label="Next mission"
        >
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M4 1L10 5.5L4 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  )
}

export default MissionSection
