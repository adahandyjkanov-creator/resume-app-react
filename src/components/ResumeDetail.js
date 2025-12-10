import React from 'react';
import './ResumeDetail.css';

const ResumeDetail = ({ resume, onBack }) => {
  if (!resume) {
    return <div className="detail-error">Резюме не найдено.</div>;
  }

  const skillsArray = resume.skills ? resume.skills.split(',').map(s => s.trim()) : [];

  return (
    <div className="detail-container">
      <button onClick={onBack} className="back-button">
        ← Назад к списку
      </button>

      <div className="detail-header">
        <h1 className="detail-name">{resume.name}</h1>
        <p className="detail-position">{resume.position}</p>
        <hr/>
      </div>

      <div className="detail-section">
        <h2 className="section-title">Контакты</h2>
        <div className="info-grid">
          <p><strong>Email:</strong> {resume.email || 'Не указан'}</p>
          <p><strong>Телефон:</strong> {resume.phone || 'Не указан'}</p>
        </div>
      </div>

      <div className="detail-section">
        <h2 className="section-title">Основная информация</h2>
        <div className="info-grid">
            <p><strong>Опыт:</strong> {resume.experience} {resume.experience === 1 ? 'год' : resume.experience > 1 && resume.experience < 5 ? 'года' : 'лет'}</p>
            <p><strong>Образование:</strong> {resume.education || 'Не указано'}</p>
        </div>
      </div>

      <div className="detail-section full-width">
        <h2 className="section-title">О сотруднике</h2>
        <p className="detail-text">{resume.about}</p>
      </div>

      <div className="detail-section full-width">
        <h2 className="section-title">Навыки</h2>
        <div className="skills-list">
          {skillsArray.length > 0 ? (
            skillsArray.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))
          ) : (
            <p className="detail-text">Навыки не указаны.</p>
          )}
        </div>
      </div>

    </div>
  );
};

export default ResumeDetail;