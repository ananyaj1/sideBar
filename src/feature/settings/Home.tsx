import '@/assets/home.css';
import { useState } from 'react';
const Home = () => {
  const [firstName, setFirstName] = useState('Ananya');
  const [lastName, setLastName] = useState('Joshi');
  const [role, setRole] = useState('Developer');
  return (
    <div className="profile">
      <div className="profile__header">
        <div>
          <h2>Profile</h2>
        </div>
        <div>
          <button>Save</button>
        </div>
      </div>
      <div className="profile__info">
        <div className="profile__info__avatar"></div>
        <div className="profile__info__details">
          <div className="profile__info__details__role">
            <span className="role__pill">{role}</span>
          </div>
          <div className="profile__info__details__name">
            {' '}
            {firstName} {lastName}{' '}
          </div>
        </div>
      </div>
      <div className="profile__edit">
        <div>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
        <div>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Developer">Developer</option>
            <option value="Manager">Manager</option>
            <option value="Designer">Designer</option>
            <option value="Intern">Intern</option>
          </select>
        </div>
      </div>
    </div>
  );
};
export default Home;
