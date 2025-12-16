"use client"

import { useState } from "react"

const MISSIONS = [
  { 
    id: 1, 
    title: "Tư vấn đầu tư", 
    description: "Cung cấp tư vấn chuyên sâu về đầu tư bất động sản công nghiệp." 
  },
  { 
    id: 2, 
    title: "Tìm kiếm nhà đầu tư", 
    description: "Đối với doanh nghiệp trong nước có nhu cầu cần tài trợ vốn, ngoài việc tư vấn phương án, thủ tục pháp lý, các chuyên gia của IIP VIETNAM còn phải thể hiện vai trò lớn hơn là tìm kiếm nhà đầu tư phù hợp để tham gia vào mỗi thương vụ." 
  },
  { 
    id: 3, 
    title: "Cầu nối các bên", 
    description: "Kết nối nhà đầu tư với các cơ hội đầu tư tiềm năng." 
  },
  { 
    id: 4, 
    title: "Cung cấp thông tin", 
    description: "Cung cấp thông tin chi tiết về thị trường bất động sản công nghiệp." 
  }
]

const MissionSection = () => {
  const [currentIndex, setCurrentIndex] = useState(1) // Start at index 1 (Tìm kiếm nhà đầu tư)
  
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? MISSIONS.length - 1 : prev - 1))
  }
  
  const handleNext = () => {
    setCurrentIndex((prev) => (prev === MISSIONS.length - 1 ? 0 : prev + 1))
  }
  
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
        <div className={`mission-dot position-${currentIndex + 1}`}></div>
        
        {/* SVG container for curved text - ALL PATHS CENTERED */}
        <div className="mission-arc-container">
          <svg viewBox="0 0 1440 778" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <defs>
              {/* Updated paths from SVG Path Editor */}
              {/* Circle reference: M 256 792.5 A 464 464 0 1 1 1184 792.5 A 464 464 0 1 1 256 792.5 */}
              
              {/* Path 1: Tìm kiếm nhà đầu tư */}
              <path 
                id="path1" 
                d="M 240 689 A 200 200 0 0 1 302 531"
                fill="none"
              />
              
              {/* Path 2: Tư vấn đầu tư */}
              <path 
                id="path2" 
                d="M 396 414 A 200 200 0 0 1 560 322" 
                fill="none"
              />
              
              {/* Path 3: Cầu nối các bên */}
              <path 
                id="path3" 
                d="M 896 312 A 200 200 0 0 1 1031 396" 
                fill="none"
              />
              
              {/* Path 4: Cung cấp thông tin */}
              <path 
                id="path4" 
                d="M 1140 531 A 200 200 0 0 1 1204 689" 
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
