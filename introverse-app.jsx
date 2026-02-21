import { useState, useEffect, useRef } from "react";

const THEME = {
  bg: "#0d0f14",
  surface: "#13161e",
  card: "#1a1e2a",
  accent: "#7c6af7",
  accentSoft: "#4f3ff0",
  mint: "#3de8b0",
  coral: "#ff6b81",
  text: "#e8eaf6",
  muted: "#6b7194",
  border: "#252a3a",
};

const USERS = [
  { id: 1, name: "Aria Moon", city: "Mumbai", avatar: "🌙", mood: "reading quietly", online: true, tags: ["books", "astronomy", "tea"] },
  { id: 2, name: "Leo Vance", city: "Mumbai", avatar: "🦊", mood: "coding at midnight", online: true, tags: ["tech", "jazz", "hiking"] },
  { id: 3, name: "Priya Sen", city: "Mumbai", avatar: "🌿", mood: "sketching", online: false, tags: ["art", "plants", "films"] },
  { id: 4, name: "Kai Nath", city: "Mumbai", avatar: "🌊", mood: "in flow state", online: true, tags: ["music", "philosophy", "cats"] },
  { id: 5, name: "Zara Singh", city: "Delhi", avatar: "✨", mood: "stargazing", online: true, tags: ["astronomy", "poetry", "travel"] },
];

const EVENTS = [
  { id: 1, title: "Silent Bookclub", date: "Feb 25", time: "6:00 PM", location: "Bandra Café", city: "Mumbai", type: "📚", attendees: 12, vibe: "Introvert-Friendly", desc: "Bring your own book. No forced conversation. Just cozy reading with others." },
  { id: 2, title: "Midnight Stargazing", date: "Mar 1", time: "9:30 PM", location: "Marine Drive", city: "Mumbai", type: "🔭", attendees: 8, vibe: "Small Group", desc: "Telescope viewing of Saturn's rings. Max 10 people." },
  { id: 3, title: "Lo-fi Art Jam", date: "Mar 5", time: "4:00 PM", location: "Lower Parel Studio", city: "Mumbai", type: "🎨", attendees: 15, vibe: "Creative", desc: "Paint to lo-fi music. No skill required. Pure expression." },
  { id: 4, title: "Philosophy Walk", date: "Mar 8", time: "7:00 AM", location: "Sanjay Gandhi Park", city: "Mumbai", type: "🌿", attendees: 6, vibe: "Thoughtful", desc: "Walk in nature and discuss big questions. Slow, intentional." },
  { id: 5, title: "Game Night (Board Games)", date: "Mar 10", time: "5:00 PM", location: "Colaba Café", city: "Mumbai", type: "🎲", attendees: 10, vibe: "Casual", desc: "Catan, Codenames, and more. Zero pressure. All skill levels." },
  { id: 6, title: "Analog Photography Walk", date: "Mar 14", time: "8:00 AM", location: "Fort District", city: "Mumbai", type: "📷", attendees: 7, vibe: "Solitude Together", desc: "Walk, shoot film, be quiet. Share results later online." },
];

const MESSAGES = {
  1: [
    { from: "them", text: "hey, saw you also tagged astronomy 🔭", time: "9:42 PM" },
    { from: "me", text: "yes! are you going to the stargazing event?", time: "9:44 PM" },
    { from: "them", text: "thinking about it. it's small group which is perfect honestly", time: "9:45 PM" },
  ],
  2: [
    { from: "them", text: "your playlist recommendation was perfect for coding sessions", time: "Yesterday" },
    { from: "me", text: "glad it helped! I've been listening to it non-stop too", time: "Yesterday" },
  ],
  4: [
    { from: "them", text: "do you think language shapes thought or the other way around?", time: "2:13 AM" },
    { from: "me", text: "been thinking about this since you asked lol", time: "8:00 AM" },
    { from: "them", text: "same, it's 3am and I'm reading Sapir-Whorf now 😅", time: "3:01 AM" },
  ],
};

const CITIES = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Pune", "New York", "London", "Tokyo", "Berlin"];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  
  body {
    background: #0d0f14;
    color: #e8eaf6;
    font-family: 'DM Sans', sans-serif;
    height: 100vh;
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
  }

  .app {
    display: flex;
    height: 100vh;
    max-width: 430px;
    margin: 0 auto;
    flex-direction: column;
    background: #0d0f14;
    position: relative;
    overflow: hidden;
  }

  .header {
    padding: 20px 20px 12px;
    background: #0d0f14;
    border-bottom: 1px solid #252a3a;
    position: relative;
    z-index: 10;
  }

  .logo {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 22px;
    letter-spacing: -0.5px;
    background: linear-gradient(135deg, #7c6af7 0%, #3de8b0 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .logo-sub {
    font-size: 11px;
    color: #6b7194;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-top: -2px;
    font-family: 'DM Sans', sans-serif;
  }

  .city-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #1a1e2a;
    border: 1px solid #252a3a;
    border-radius: 20px;
    padding: 5px 12px;
    font-size: 12px;
    color: #3de8b0;
    cursor: pointer;
    transition: all 0.2s;
  }

  .city-pill:hover { background: #252a3a; }

  .tab-bar {
    display: flex;
    background: #0d0f14;
    border-top: 1px solid #252a3a;
    position: relative;
    z-index: 10;
  }

  .tab {
    flex: 1;
    padding: 12px 0 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    cursor: pointer;
    transition: all 0.2s;
    color: #6b7194;
    font-size: 10px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .tab.active { color: #7c6af7; }
  .tab-icon { font-size: 18px; line-height: 1; }

  .content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    scrollbar-width: none;
  }

  .content::-webkit-scrollbar { display: none; }

  .section-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 18px;
    margin-bottom: 4px;
    color: #e8eaf6;
  }

  .section-sub {
    font-size: 12px;
    color: #6b7194;
    margin-bottom: 16px;
  }

  /* PEOPLE */
  .people-grid {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .person-card {
    background: #1a1e2a;
    border: 1px solid #252a3a;
    border-radius: 16px;
    padding: 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }

  .person-card::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, #7c6af7, #3de8b0);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .person-card:hover { background: #1e2232; border-color: #7c6af733; }
  .person-card:hover::before { opacity: 1; }

  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: #252a3a;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    position: relative;
    flex-shrink: 0;
  }

  .online-dot {
    width: 10px;
    height: 10px;
    background: #3de8b0;
    border-radius: 50%;
    position: absolute;
    bottom: -1px;
    right: -1px;
    border: 2px solid #0d0f14;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(61, 232, 176, 0.4); }
    50% { box-shadow: 0 0 0 5px rgba(61, 232, 176, 0); }
  }

  .person-info { flex: 1; min-width: 0; }
  .person-name {
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    font-size: 15px;
    color: #e8eaf6;
  }

  .person-mood {
    font-size: 11px;
    color: #6b7194;
    margin-top: 1px;
    font-style: italic;
  }

  .person-tags {
    display: flex;
    gap: 4px;
    margin-top: 8px;
    flex-wrap: wrap;
  }

  .tag {
    background: #252a3a;
    border-radius: 8px;
    padding: 2px 8px;
    font-size: 10px;
    color: #7c6af7;
    font-weight: 500;
  }

  /* EVENTS */
  .events-list { display: flex; flex-direction: column; gap: 12px; }

  .event-card {
    background: #1a1e2a;
    border: 1px solid #252a3a;
    border-radius: 18px;
    padding: 16px;
    cursor: pointer;
    transition: all 0.25s;
    position: relative;
    overflow: hidden;
  }

  .event-card::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 18px;
    border: 1px solid transparent;
    background: linear-gradient(135deg, #7c6af733, transparent) border-box;
    -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: destination-out;
    mask-composite: exclude;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .event-card:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(124, 106, 247, 0.15); }
  .event-card:hover::after { opacity: 1; }

  .event-header { display: flex; align-items: flex-start; gap: 12px; }
  .event-emoji {
    width: 44px;
    height: 44px;
    background: linear-gradient(135deg, #252a3a, #1a1e2a);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
    border: 1px solid #252a3a;
  }

  .event-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 15px;
    color: #e8eaf6;
    line-height: 1.3;
  }

  .event-meta { font-size: 11px; color: #6b7194; margin-top: 3px; }
  .event-desc { font-size: 12px; color: #8b91b3; margin-top: 10px; line-height: 1.5; }

  .event-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid #252a3a;
  }

  .vibe-badge {
    background: rgba(124, 106, 247, 0.15);
    border: 1px solid rgba(124, 106, 247, 0.3);
    border-radius: 20px;
    padding: 3px 10px;
    font-size: 10px;
    color: #7c6af7;
    font-weight: 500;
  }

  .attendees {
    font-size: 11px;
    color: #3de8b0;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .join-btn {
    background: linear-gradient(135deg, #7c6af7, #4f3ff0);
    border: none;
    border-radius: 20px;
    padding: 5px 14px;
    font-size: 11px;
    font-weight: 600;
    color: white;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }

  .join-btn:hover { transform: scale(1.05); box-shadow: 0 4px 15px rgba(124, 106, 247, 0.4); }
  .join-btn.joined { background: rgba(61, 232, 176, 0.15); border: 1px solid #3de8b0; color: #3de8b0; }

  /* CHAT LIST */
  .chat-list { display: flex; flex-direction: column; gap: 2px; }
  .chat-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-radius: 14px;
    cursor: pointer;
    transition: background 0.15s;
  }

  .chat-item:hover { background: #1a1e2a; }
  .chat-item.active { background: #1a1e2a; }
  .chat-preview { flex: 1; min-width: 0; }
  .chat-name { font-weight: 500; font-size: 14px; color: #e8eaf6; }
  .chat-last { font-size: 12px; color: #6b7194; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chat-time { font-size: 10px; color: #6b7194; flex-shrink: 0; }

  /* CHAT VIEW */
  .chat-view {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .chat-header {
    padding: 12px 16px;
    border-bottom: 1px solid #252a3a;
    display: flex;
    align-items: center;
    gap: 10px;
    background: #0d0f14;
  }

  .back-btn {
    background: none;
    border: none;
    color: #7c6af7;
    font-size: 20px;
    cursor: pointer;
    padding: 4px;
  }

  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    scrollbar-width: none;
  }

  .chat-messages::-webkit-scrollbar { display: none; }

  .bubble {
    max-width: 75%;
    padding: 10px 14px;
    border-radius: 18px;
    font-size: 14px;
    line-height: 1.5;
    position: relative;
  }

  .bubble.me {
    background: linear-gradient(135deg, #7c6af7, #4f3ff0);
    color: white;
    align-self: flex-end;
    border-bottom-right-radius: 4px;
  }

  .bubble.them {
    background: #1a1e2a;
    color: #e8eaf6;
    align-self: flex-start;
    border-bottom-left-radius: 4px;
    border: 1px solid #252a3a;
  }

  .bubble-time { font-size: 10px; color: rgba(255,255,255,0.5); margin-top: 4px; text-align: right; }
  .bubble.them .bubble-time { color: #6b7194; }

  .chat-input-bar {
    padding: 12px 16px;
    border-top: 1px solid #252a3a;
    display: flex;
    gap: 10px;
    align-items: center;
    background: #0d0f14;
  }

  .chat-input {
    flex: 1;
    background: #1a1e2a;
    border: 1px solid #252a3a;
    border-radius: 22px;
    padding: 10px 16px;
    color: #e8eaf6;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
  }

  .chat-input::placeholder { color: #4b506b; }
  .chat-input:focus { border-color: #7c6af7; }

  .send-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: linear-gradient(135deg, #7c6af7, #4f3ff0);
    border: none;
    color: white;
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.15s;
    flex-shrink: 0;
  }

  .send-btn:hover { transform: scale(1.1); }

  /* PROFILE */
  .profile-card {
    background: linear-gradient(135deg, #1a1e2a, #13161e);
    border: 1px solid #252a3a;
    border-radius: 24px;
    padding: 24px;
    text-align: center;
    margin-bottom: 16px;
  }

  .profile-avatar {
    width: 72px;
    height: 72px;
    background: linear-gradient(135deg, #7c6af7, #3de8b0);
    border-radius: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36px;
    margin: 0 auto 12px;
  }

  .profile-name {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 20px;
    margin-bottom: 4px;
  }

  .profile-bio { font-size: 13px; color: #6b7194; line-height: 1.5; }

  .stat-row {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid #252a3a;
  }

  .stat { text-align: center; }
  .stat-num {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 20px;
    color: #7c6af7;
  }

  .stat-label { font-size: 10px; color: #6b7194; text-transform: uppercase; letter-spacing: 1px; }

  .setting-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid #252a3a;
  }

  .setting-label { font-size: 14px; color: #e8eaf6; }
  .setting-sub { font-size: 11px; color: #6b7194; margin-top: 2px; }

  .toggle {
    width: 44px;
    height: 24px;
    border-radius: 12px;
    background: #7c6af7;
    position: relative;
    cursor: pointer;
    transition: background 0.2s;
  }

  .toggle::after {
    content: '';
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    position: absolute;
    top: 2px;
    right: 2px;
    transition: transform 0.2s;
  }

  .toggle.off { background: #252a3a; }
  .toggle.off::after { transform: translateX(-20px); }

  .city-modal {
    position: absolute;
    inset: 0;
    background: rgba(13, 15, 20, 0.95);
    z-index: 100;
    display: flex;
    flex-direction: column;
    padding: 40px 20px 20px;
    animation: slideUp 0.2s ease;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .city-modal-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 22px;
    margin-bottom: 8px;
  }

  .city-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 20px;
  }

  .city-option {
    background: #1a1e2a;
    border: 1px solid #252a3a;
    border-radius: 14px;
    padding: 16px;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 14px;
    color: #e8eaf6;
    font-weight: 500;
  }

  .city-option:hover { border-color: #7c6af7; background: #1e2232; }
  .city-option.selected { border-color: #7c6af7; background: rgba(124, 106, 247, 0.1); color: #7c6af7; }

  .close-btn {
    background: #1a1e2a;
    border: 1px solid #252a3a;
    border-radius: 12px;
    padding: 12px;
    color: #e8eaf6;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    cursor: pointer;
    margin-top: 16px;
    transition: background 0.2s;
  }

  .close-btn:hover { background: #252a3a; }

  .empty-state {
    text-align: center;
    padding: 40px 20px;
    color: #6b7194;
  }

  .empty-emoji { font-size: 40px; margin-bottom: 12px; }
  .empty-text { font-size: 14px; line-height: 1.6; }
`;

export default function IntroVerseApp() {
  const [tab, setTab] = useState("people");
  const [city, setCity] = useState("Mumbai");
  const [showCityModal, setShowCityModal] = useState(false);
  const [activeChat, setActiveChat] = useState(null);
  const [chatMessages, setChatMessages] = useState(MESSAGES);
  const [inputText, setInputText] = useState("");
  const [joinedEvents, setJoinedEvents] = useState(new Set());
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeChat, chatMessages]);

  const sendMessage = () => {
    if (!inputText.trim() || !activeChat) return;
    setChatMessages(prev => ({
      ...prev,
      [activeChat.id]: [
        ...(prev[activeChat.id] || []),
        { from: "me", text: inputText.trim(), time: "now" }
      ]
    }));
    setInputText("");
  };

  const localUsers = USERS.filter(u => u.city === city && u.id !== 1);
  const localEvents = EVENTS.filter(e => e.city === city);

  const renderPeople = () => (
    <div className="content">
      <div className="section-title">Nearby Souls</div>
      <div className="section-sub">Quiet people, deep connections in {city}</div>
      <div className="people-grid">
        {localUsers.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">🌙</div>
            <div className="empty-text">No one from {city} yet.<br/>Be the first quiet soul here.</div>
          </div>
        ) : localUsers.map(user => (
          <div key={user.id} className="person-card" onClick={() => { setActiveChat(user); setTab("chat"); }}>
            <div className="avatar">
              {user.avatar}
              {user.online && <div className="online-dot" />}
            </div>
            <div className="person-info">
              <div className="person-name">{user.name}</div>
              <div className="person-mood">"{user.mood}"</div>
              <div className="person-tags">
                {user.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
            <div style={{ color: "#252a3a", fontSize: 20 }}>›</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEvents = () => (
    <div className="content">
      <div className="section-title">Upcoming in {city}</div>
      <div className="section-sub">Curated for introvert energy</div>
      <div className="events-list">
        {localEvents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">🌿</div>
            <div className="empty-text">No events in {city} yet.<br/>Try a different city.</div>
          </div>
        ) : localEvents.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-header">
              <div className="event-emoji">{event.type}</div>
              <div style={{ flex: 1 }}>
                <div className="event-title">{event.title}</div>
                <div className="event-meta">📅 {event.date} • ⏰ {event.time} • 📍 {event.location}</div>
              </div>
            </div>
            <div className="event-desc">{event.desc}</div>
            <div className="event-footer">
              <span className="vibe-badge">{event.vibe}</span>
              <span className="attendees">👥 {event.attendees + (joinedEvents.has(event.id) ? 1 : 0)}</span>
              <button
                className={`join-btn ${joinedEvents.has(event.id) ? "joined" : ""}`}
                onClick={() => setJoinedEvents(prev => {
                  const next = new Set(prev);
                  next.has(event.id) ? next.delete(event.id) : next.add(event.id);
                  return next;
                })}
              >
                {joinedEvents.has(event.id) ? "✓ Joined" : "Join"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const chatUsers = USERS.filter(u => chatMessages[u.id]);

  const renderChatList = () => (
    <div className="content">
      <div className="section-title">Conversations</div>
      <div className="section-sub">No small talk, promise</div>
      {chatUsers.length === 0 ? (
        <div className="empty-state">
          <div className="empty-emoji">💬</div>
          <div className="empty-text">Start a conversation from the People tab.</div>
        </div>
      ) : (
        <div className="chat-list">
          {chatUsers.map(user => {
            const msgs = chatMessages[user.id] || [];
            const last = msgs[msgs.length - 1];
            return (
              <div key={user.id} className="chat-item" onClick={() => setActiveChat(user)}>
                <div className="avatar" style={{ width: 46, height: 46 }}>
                  {user.avatar}
                  {user.online && <div className="online-dot" />}
                </div>
                <div className="chat-preview">
                  <div className="chat-name">{user.name}</div>
                  <div className="chat-last">{last?.from === "me" ? "You: " : ""}{last?.text}</div>
                </div>
                <div className="chat-time">{last?.time}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderActiveChat = () => {
    const msgs = chatMessages[activeChat.id] || [];
    return (
      <div className="chat-view">
        <div className="chat-header">
          <button className="back-btn" onClick={() => setActiveChat(null)}>‹</button>
          <div className="avatar" style={{ width: 38, height: 38, fontSize: 20 }}>
            {activeChat.avatar}
            {activeChat.online && <div className="online-dot" />}
          </div>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: 14 }}>{activeChat.name}</div>
            <div style={{ fontSize: 11, color: "#3de8b0" }}>{activeChat.online ? "online" : "offline"}</div>
          </div>
        </div>
        <div className="chat-messages">
          {msgs.length === 0 && (
            <div className="empty-state" style={{ marginTop: 40 }}>
              <div className="empty-emoji">🌙</div>
              <div className="empty-text">Start the conversation.<br/>No pressure.</div>
            </div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={`bubble ${m.from}`}>
              {m.text}
              <div className="bubble-time">{m.time}</div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <div className="chat-input-bar">
          <input
            className="chat-input"
            placeholder="say something real..."
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
          />
          <button className="send-btn" onClick={sendMessage}>➤</button>
        </div>
      </div>
    );
  };

  const renderProfile = () => (
    <div className="content">
      <div className="profile-card">
        <div className="profile-avatar">🦋</div>
        <div className="profile-name">You (Introvert #1)</div>
        <div className="profile-bio">Quiet thinker. Deep conversations only. Found in corners with good books and bad lighting.</div>
        <div className="stat-row">
          <div className="stat"><div className="stat-num">3</div><div className="stat-label">Connections</div></div>
          <div className="stat"><div className="stat-num">{joinedEvents.size}</div><div className="stat-label">Events</div></div>
          <div className="stat"><div className="stat-num">12</div><div className="stat-label">Days</div></div>
        </div>
      </div>

      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: "#6b7194", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>Preferences</div>
        {[
          { label: "Introvert Mode", sub: "Limit suggestions to max-10 events", on: true },
          { label: "Anonymous Browse", sub: "Browse people without being seen", on: false },
          { label: "Event Reminders", sub: "Gentle nudge 1hr before", on: true },
          { label: "Read Receipts", sub: "Show when you've read messages", on: false },
        ].map((s, i) => (
          <div key={i} className="setting-row">
            <div>
              <div className="setting-label">{s.label}</div>
              <div className="setting-sub">{s.sub}</div>
            </div>
            <div className={`toggle ${s.on ? "" : "off"}`} />
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", padding: "16px 0" }}>
        <div style={{ fontSize: 11, color: "#4b506b" }}>IntroVerse v1.0 • Made for quiet people 🌙</div>
      </div>
    </div>
  );

  const renderCityModal = () => (
    <div className="city-modal">
      <div className="city-modal-title">Choose Your City</div>
      <div style={{ fontSize: 13, color: "#6b7194" }}>Connect with introverts near you</div>
      <div className="city-grid">
        {CITIES.map(c => (
          <div
            key={c}
            className={`city-option ${city === c ? "selected" : ""}`}
            onClick={() => { setCity(c); setShowCityModal(false); }}
          >
            {c}
          </div>
        ))}
      </div>
      <button className="close-btn" onClick={() => setShowCityModal(false)}>Close</button>
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {showCityModal && renderCityModal()}

        <div className="header">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div className="logo">IntroVerse</div>
              <div className="logo-sub">for quiet souls</div>
            </div>
            <div className="city-pill" onClick={() => setShowCityModal(true)}>
              📍 {city} ▾
            </div>
          </div>
        </div>

        <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          {activeChat && tab === "chat" ? renderActiveChat() : (
            <>
              {tab === "people" && renderPeople()}
              {tab === "events" && renderEvents()}
              {tab === "chat" && renderChatList()}
              {tab === "profile" && renderProfile()}
            </>
          )}
        </div>

        <div className="tab-bar">
          {[
            { id: "people", icon: "🌙", label: "People" },
            { id: "events", icon: "🎯", label: "Events" },
            { id: "chat", icon: "💬", label: "Chats" },
            { id: "profile", icon: "🦋", label: "Profile" },
          ].map(t => (
            <div
              key={t.id}
              className={`tab ${tab === t.id ? "active" : ""}`}
              onClick={() => { setTab(t.id); if (t.id !== "chat") setActiveChat(null); }}
            >
              <div className="tab-icon">{t.icon}</div>
              {t.label}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
