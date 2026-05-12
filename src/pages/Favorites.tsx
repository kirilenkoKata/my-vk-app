

// src/pages/Favorites.tsx
import { Div, Title, Text } from "@vkontakte/vkui";
import { Footer } from "../components/Footer";
import { useRouteNavigator } from "@vkontakte/vk-mini-apps-router";
import { Icon28Hearts2 } from "@vkontakte/icons";
import { useState, useEffect } from "react";

interface Note {
  id: number;
  title: string;
  text: string;
  date: string;
  isFavorite: boolean;
}

export const Favorites = () => {
  const routeNavigator = useRouteNavigator();
  const [favorites, setFavorites] = useState<Note[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      const allNotes: Note[] = JSON.parse(savedNotes);
      // Сортируем избранные заметки от новых к старым
      const sortedFavorites = allNotes
        .filter(note => note.isFavorite)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setFavorites(sortedFavorites);
    }
  };

  const removeFromFavorites = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      const allNotes: Note[] = JSON.parse(savedNotes);
      const updatedNotes = allNotes.map(note => 
        note.id === id ? { ...note, isFavorite: false } : note
      );
      localStorage.setItem("notes", JSON.stringify(updatedNotes));
      // Обновляем список избранных с сортировкой
      const newFavorites = updatedNotes
        .filter(note => note.isFavorite)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setFavorites(newFavorites);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')} ${date.getDate().toString().padStart(2, '0')}.${(date.getMonth()+1).toString().padStart(2, '0')}.${date.getFullYear().toString().slice(-2)}`;
  };

  const handleNoteClick = (note: Note) => {
    routeNavigator.push(`/edit-note/${note.id}`);
  };

  // Функция для обрезки текста до 70 символов
  const truncateText = (text: string, maxLength: number = 70) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <>
      <div className="favorites-page">
        <div className="page-header">
          <Title level="2" style={{ color: "white", margin: 0 }}>
            Лучшие из лучших
          </Title>
          <div style={{ width: 28 }} />
        </div>

        <Div className="all-notes-content">
          {favorites.length === 0 ? (
            <div className="empty-notes">
              <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 17, textAlign: "center" ,padding:20,background:"#160e0e",border: "1px solid #757474"}}>
                🌠 Нет избранных записей
              </Text>
            </div>
          ) : (
            <div className="notes-list">
              {favorites.map((note) => (
                <div key={note.id} className="note-card" onClick={() => handleNoteClick(note)}>
                  <div className="note-header">
                    <div className="note-date">{formatDate(note.date)}</div>
                    <button 
                      className="favorite-button"
                      onClick={(e) => removeFromFavorites(note.id, e)}
                    >
                     <Icon28Hearts2 fill="#ff0e0e" />
                    </button>
                  </div>
                  <div className="note-title">{note.title || "Без названия"}</div>
                  <div className="note-text-preview">{truncateText(note.text)}</div>
                </div>
              ))}
            </div>
          )}
        </Div>
      </div>
      <Footer currentTab="favorites" />
    </>
  );
};