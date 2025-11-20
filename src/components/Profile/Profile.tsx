import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { User, UserUpdate } from '../../types/user';
import { apiService } from '../../services/api';
import './Profile.css';

const Profile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserUpdate>({});
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const userData = await apiService.getCurrentUser();
      setUser(userData);

      setFormData({
        first_name: userData.first_name || '',
        last_name: userData.last_name || '',
        middle_name: userData.middle_name || '',
        email: userData.email || '',
        birthday: userData.birthday || '',
        city: userData.city || '',
        department: userData.department || '',
        supervisor: userData.supervisor || '',
        started_working: userData.started_working || '',
        telephone_number: userData.telephone_number || '',
        tg_username: userData.tg_username || '',
        about_myself: userData.about_myself || ''
      });
    } catch (error) {
      toast.error('Ошибка загрузки данных пользователя');
    }
  };


  const getFullName = () => {
    const parts = [formData.first_name, formData.middle_name, formData.last_name].filter(Boolean);
    return parts.join(' ') || 'Не указано';
  };

  const handleChange = (field: keyof UserUpdate, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage('');

    try {
      if (user) {
        const updatedUser = await apiService.updateUser(user.id, formData);
        setUser(updatedUser);
        setIsEditing(false);
        setMessage('Данные успешно обновлены');
        toast.success('Профиль обновлен');
      }
    } catch (error) {
      setMessage('Ошибка обновления данных');
      toast.error('Ошибка при сохранении');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (user) {

      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        middle_name: user.middle_name || '',
        email: user.email || '',
        birthday: user.birthday || '',
        city: user.city || '',
        department: user.department || '',
        supervisor: user.supervisor || '',
        started_working: user.started_working || '',
        telephone_number: user.telephone_number || '',
        tg_username: user.tg_username || '',
        about_myself: user.about_myself || ''
      });
    }
    setIsEditing(false);
    setMessage('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      toast.info('Функция загрузки фото в разработке');
    }
  };

  if (!user) {
    return <div>Загрузка...</div>;
  }

  return (
      <div className="profile">
        <main className="profile-content">
          <div className="profile-admin">
            {message && (
                <div className={`message ${message.includes('Ошибка') ? 'error' : 'success'}`}>
                  {message}
                </div>
            )}

            <div className="profile-main-layout">
              <div className="photo-column">
                <div className="employee-photo">
                  <div className="photo-placeholder">
                    <span className="photo-text">Фото сотрудника</span>
                  </div>
                </div>

                {!isEditing ? (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="edit-profile-button"
                    >
                      Редактировать профиль
                    </button>
                ) : (
                    <div className="edit-actions">
                      <div className="file-upload-section">
                        <label htmlFor="photo-upload" className="file-upload-button">
                          Выбрать фото
                        </label>
                        <input
                            id="photo-upload"
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="file-input"
                        />
                      </div>
                      <button
                          onClick={handleSave}
                          disabled={isSaving}
                          className="save-button"
                      >
                        {isSaving ? 'Сохранение...' : 'Сохранить'}
                      </button>
                      <button
                          onClick={handleCancel}
                          className="cancel-button"
                      >
                        Отмена
                      </button>
                    </div>
                )}
              </div>

              <div className="data-column">
                <div className="profile-section">
                  <div className="section-content">
                    <div className="info-group">
                      <div className="info-column">
                        {!isEditing ? (
                            <div className="info-item">
                              <label>ФИО:</label>
                              <span className="employee-name">{getFullName()}</span>
                            </div>
                        ) : (
                            <>
                              <div className="form-group">
                                <label htmlFor="first_name">Имя</label>
                                <input
                                    id="first_name"
                                    type="text"
                                    value={formData.first_name || ''}
                                    onChange={(e) => handleChange('first_name', e.target.value)}
                                    placeholder="Введите имя"
                                />
                              </div>
                              <div className="form-group">
                                <label htmlFor="last_name">Фамилия</label>
                                <input
                                    id="last_name"
                                    type="text"
                                    value={formData.last_name || ''}
                                    onChange={(e) => handleChange('last_name', e.target.value)}
                                    placeholder="Введите фамилию"
                                />
                              </div>
                              <div className="form-group">
                                <label htmlFor="middle_name">Отчество</label>
                                <input
                                    id="middle_name"
                                    type="text"
                                    value={formData.middle_name || ''}
                                    onChange={(e) => handleChange('middle_name', e.target.value)}
                                    placeholder="Введите отчество"
                                />
                              </div>
                            </>
                        )}

                        {!isEditing ? (
                            <>
                              <div className="info-item">
                                <label>Дата рождения:</label>
                                <span>{formData.birthday || 'Не указано'}</span>
                              </div>
                              <div className="info-item">
                                <label>Город:</label>
                                <span>{formData.city || 'Не указано'}</span>
                              </div>
                            </>
                        ) : (
                            <>
                              <div className="form-group">
                                <label htmlFor="birthday">Дата рождения</label>
                                <input
                                    id="birthday"
                                    type="date"
                                    value={formData.birthday || ''}
                                    onChange={(e) => handleChange('birthday', e.target.value)}
                                />
                              </div>
                              <div className="form-group">
                                <label htmlFor="city">Город</label>
                                <input
                                    id="city"
                                    type="text"
                                    value={formData.city || ''}
                                    onChange={(e) => handleChange('city', e.target.value)}
                                    placeholder="Введите город"
                                />
                              </div>
                            </>
                        )}
                      </div>

                      <div className="info-column">
                        {!isEditing ? (
                            <>
                              <div className="info-item">
                                <label>Почта:</label>
                                <span>{formData.email}</span>
                              </div>
                              <div className="info-item">
                                <label>Телефон:</label>
                                <span>{formData.telephone_number || 'Не указано'}</span>
                              </div>
                              <div className="info-item">
                                <label>Телеграм:</label>
                                <span>{formData.tg_username || 'Не указано'}</span>
                              </div>
                            </>
                        ) : (
                            <>
                              <div className="form-group">
                                <label htmlFor="email">Почта</label>
                                <input
                                    id="email"
                                    type="email"
                                    value={formData.email || ''}
                                    onChange={(e) => handleChange('email', e.target.value)}
                                    placeholder="Введите email"
                                />
                              </div>
                              <div className="form-group">
                                <label htmlFor="telephone_number">Телефон</label>
                                <input
                                    id="telephone_number"
                                    type="tel"
                                    value={formData.telephone_number || ''}
                                    onChange={(e) => handleChange('telephone_number', e.target.value)}
                                    placeholder="Введите телефон"
                                />
                              </div>
                              <div className="form-group">
                                <label htmlFor="tg_username">Телеграм</label>
                                <input
                                    id="tg_username"
                                    type="text"
                                    value={formData.tg_username || ''}
                                    onChange={(e) => handleChange('tg_username', e.target.value)}
                                    placeholder="Введите Telegram"
                                />
                              </div>
                            </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="section-divider"></div>

                <div className="profile-section">
                  <div className="section-content">
                    <div className="info-group">
                      <div className="info-column">
                        {!isEditing ? (
                            <>
                              <div className="info-item">
                                <label>Департамент:</label>
                                <span>{formData.department || 'Не указано'}</span>
                              </div>
                              <div className="info-item">
                                <label>Руководитель:</label>
                                <span>{formData.supervisor || 'Не указано'}</span>
                              </div>
                            </>
                        ) : (
                            <>
                              <div className="form-group">
                                <label htmlFor="department">Департамент</label>
                                <input
                                    id="department"
                                    type="text"
                                    value={formData.department || ''}
                                    onChange={(e) => handleChange('department', e.target.value)}
                                    placeholder="Введите департамент"
                                />
                              </div>
                              <div className="form-group">
                                <label htmlFor="supervisor">Руководитель</label>
                                <input
                                    id="supervisor"
                                    type="text"
                                    value={formData.supervisor || ''}
                                    onChange={(e) => handleChange('supervisor', e.target.value)}
                                    placeholder="Введите ФИО руководителя"
                                />
                              </div>
                            </>
                        )}
                      </div>

                      <div className="info-column">
                        {!isEditing ? (
                            <>
                              <div className="info-item">
                                <label>Дата начала работы:</label>
                                <span>{formData.started_working || 'Не указано'}</span>
                              </div>
                            </>
                        ) : (
                            <>
                              <div className="form-group">
                                <label htmlFor="started_working">Дата начала работы</label>
                                <input
                                    id="started_working"
                                    type="date"
                                    value={formData.started_working || ''}
                                    onChange={(e) => handleChange('started_working', e.target.value)}
                                />
                              </div>
                            </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="section-divider"></div>

                <div className="profile-section">
                  <div className="section-content">
                    {!isEditing ? (
                        <div className="personal-info-view">
                          <label>О себе:</label>
                          <p>{formData.about_myself || 'Не указано'}</p>
                        </div>
                    ) : (
                        <div className="textarea-group">
                          <label>О себе:</label>
                          <textarea
                              value={formData.about_myself || ''}
                              onChange={(e) => handleChange('about_myself', e.target.value)}
                              placeholder="Расскажите о себе..."
                              rows={4}
                              className="personal-info-textarea"
                          />
                        </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
  );
};

export default Profile;