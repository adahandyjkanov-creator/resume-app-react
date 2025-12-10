import React from 'react';
import './ResumeCard.css';

const ResumeCard = ({ resume, onEdit, onDelete, onClick }) => {

  const handleActionClick = (e, action) => {
    e.stopPropagation(); 
    action(resume.id);
  };

  return (
    <div className="card" onClick={onClick}> 
      <div className="card-info">
        <h3 className="card-name">{resume.name}</h3>
        <p className="card-position">{resume.position}</p>

        <div className="card-details">
            <p><strong>Опыт:</strong> {resume.experience} {resume.experience === 1 ? 'год' : resume.experience > 1 && resume.experience < 5 ? 'года' : 'лет'}</p>
            <p><strong>Email:</strong> {resume.email || 'Не указан'}</p>
            <p><strong>Телефон:</strong> {resume.phone || 'Не указан'}</p>
        </div>
      </div>

      <div className="card-actions">
        <button 
          className="action-button edit-button" 
          onClick={(e) => handleActionClick(e, onEdit)}
        >
          Редактировать
        </button>
        <button 
          className="action-button delete-button" 
          onClick={(e) => handleActionClick(e, onDelete)}
        >
          Удалить
        </button>
      </div>
    </div>
  );
};

export default ResumeCard;