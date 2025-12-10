import React, { useState } from 'react';
import './ResumeList.css';
import ResumeForm from './ResumeForm';
import ResumeCard from './ResumeCard'; 
import ResumeDetail from './ResumeDetail'; 

const initialResumes = [
  {
    id: 1,
    name: "Иванов Иван",
    position: "React-разработчик",
    email: "ivan@example.com",
    phone: "+7 900 123 45 67",
    experience: 3,
    education: "МГУ, Факультет ВМК",
    skills: "JavaScript, React, Redux, Node.js",
    about: "Опытный разработчик с фокусом на создание быстрых и масштабируемых пользовательских интерфейсов."
  },
  {
    id: 2,
    name: "Петрова Елена",
    position: "Менеджер по продажам",
    email: "elena@example.com",
    phone: "+7 900 765 43 21",
    experience: 5,
    education: "РАНХиГС, Управление",
    skills: "CRM, B2B продажи, Переговоры",
    about: "Энергичный менеджер с доказанным опытом увеличения объемов продаж."
  }
];

const ResumeList = () => {
  const [resumes, setResumes] = useState(initialResumes); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null); 
  const [selectedResumeId, setSelectedResumeId] = useState(null); 

  // --- Функции управления состоянием ---
  const handleOpenModal = (id = null) => {
    setSelectedResumeId(null); 
    setEditingId(id);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleViewDetail = (id) => {
    setSelectedResumeId(id);
  };
  const handleBackToList = () => {
    setSelectedResumeId(null);
  };

  const handleSaveResume = (resumeData) => {
    if (editingId) {
      setResumes(prevResumes => 
        prevResumes.map(r => 
          r.id === editingId ? { ...resumeData, id: editingId } : r
        )
      );
      setSelectedResumeId(editingId); 
    } else {
      const newResume = { ...resumeData, id: Date.now() };
      setResumes(prevResumes => [newResume, ...prevResumes]);
      setSelectedResumeId(null); 
    }
    handleCloseModal();
  };

  const handleDeleteResume = (id) => {
    if (window.confirm("Вы уверены, что хотите удалить это резюме?")) {
      setResumes(prevResumes => prevResumes.filter(r => r.id !== id));
      if (selectedResumeId === id) {
          setSelectedResumeId(null); 
      }
    }
  };

  const filteredResumes = resumes.filter(resume => 
    resume.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resume.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resumeToEdit = resumes.find(r => r.id === editingId);
  const selectedResume = resumes.find(r => r.id === selectedResumeId);


  // --- ОСНОВНОЙ РЕНДЕРИНГ: СКОРОСТЬ ПЕРЕКЛЮЧЕНИЯ ---
  if (selectedResumeId) {
    return (
      <ResumeDetail 
        resume={selectedResume} 
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="resume-container">
      <header className="resume-header">
        <h1 className="resume-title">Резюме сотрудников</h1>
      </header>

      <div className="resume-controls">
        <input 
          type="text" 
          placeholder="Поиск по имени, должности..." 
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button 
          className="add-button" 
          onClick={() => handleOpenModal(null)}
        >
          + Добавить резюме
        </button>
      </div>

      <p className="resume-count">Всего резюме: {filteredResumes.length}</p>

      {isModalOpen && (
        <ResumeForm 
          onClose={handleCloseModal} 
          onSubmit={handleSaveResume}
          initialData={resumeToEdit} 
          isEdit={!!editingId}
        />
      )}

      <div className="resume-items-list">
        {filteredResumes.length === 0 ? (
          <p className="empty-message">Список резюме пуст.</p>
        ) : (
          filteredResumes.map(resume => (
            <ResumeCard 
              key={resume.id} 
              resume={resume} 
              onEdit={() => handleOpenModal(resume.id)} 
              onDelete={handleDeleteResume}
              onClick={() => handleViewDetail(resume.id)} 
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ResumeList;