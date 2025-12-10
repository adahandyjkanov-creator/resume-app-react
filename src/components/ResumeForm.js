import React, { useState, useEffect } from 'react';
import './ResumeForm.css';

const ResumeForm = ({ onClose, onSubmit, initialData, isEdit }) => {
  const [formData, setFormData] = useState(
    initialData || { 
      name: '',
      position: '',
      email: '',
      phone: '',
      experience: '',
      education: '',
      skills: '',
      about: '',
    }
  );

  useEffect(() => {
    if (initialData) {
        setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.position) {
      alert('Пожалуйста, заполните Имя и Должность.');
      return;
    }
    onSubmit(formData); 
  };

  const title = isEdit ? "Редактировать резюме" : "Добавить резюме";
  const buttonText = isEdit ? "Сохранить изменения" : "Сохранить";

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2 className="modal-title">{title}</h2> 

        <form onSubmit={handleSubmit} className="form-grid">

          <label>Полное имя *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required className="full-width"/>

          <label>Должность *</label>
          <input type="text" name="position" value={formData.position} onChange={handleChange} required className="full-width"/>

          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange}/>

          <label>Телефон</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange}/>

          <label>Опыт (лет) *</label>
          <input type="number" name="experience" value={formData.experience} onChange={handleChange} required/>

          <label>Образование</label>
          <input type="text" name="education" value={formData.education} onChange={handleChange}/>

          <label className="full-width">Навыки (через запятую)</label>
          <input type="text" name="skills" value={formData.skills} onChange={handleChange} className="full-width"/>

          <label className="full-width">О сотруднике *</label>
          <textarea name="about" value={formData.about} onChange={handleChange} rows="4" required className="full-width"></textarea>

          <div className="form-actions full-width">
            <button type="button" onClick={onClose} className="cancel-button">
              Отмена
            </button>
            <button type="submit" className="submit-button">
              {buttonText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResumeForm;