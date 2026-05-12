
// src/pages/AllNotes.tsx
import { Div, Title, Text, Button } from "@vkontakte/vkui";
import { Footer } from "../components/Footer";
import { useRouteNavigator } from "@vkontakte/vk-mini-apps-router";
import { Icon28Hearts2Outline, Icon28Hearts2 } from "@vkontakte/icons";
import { useState, useEffect } from "react";

interface Note {
  id: number;
  title: string;
  text: string;
  date: string;
  isFavorite: boolean;
}

export const AllNotes = () => {
  const routeNavigator = useRouteNavigator();
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = () => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      const parsedNotes = JSON.parse(savedNotes);
      // Сортируем заметки от новых к старым (по дате в обратном порядке)
      const sortedNotes = parsedNotes.sort((a: Note, b: Note) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setNotes(sortedNotes);
    }
  };

  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedNotes = notes.map(note => 
      note.id === id ? { ...note, isFavorite: !note.isFavorite } : note
    );
    // Сохраняем без сортировки, чтобы сохранить порядок
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
    // Применяем сортировку после обновления
    const sortedNotes = updatedNotes.sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setNotes(sortedNotes);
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
      <div className="all-notes-page">
        <div className="page-header">
          <Title level="2" style={{ color: "white", margin: 0 }}>
            ВСЕ ЗАПИСИ
          </Title>
          <div style={{ width: 28 }} />
        </div>

        <Div className="all-notes-content">
          {notes.length === 0 ? (
            <div className="empty-notes">
              <Text style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, textAlign: "center", background:" #110b0a",    padding:10, border: "1px solid #957f7f52", borderRadius: 10}}>
                нет историй
              </Text>
              <br/>
              <Button 
                className="save-button"
                onClick={() => routeNavigator.push("/create-note")}
                style={{ marginTop: 30 }}
              >
                Написать
              </Button>
            </div>
          ) : (
            <div className="notes-list">
              {notes.map((note) => (
                <div key={note.id} className="note-card" onClick={() => handleNoteClick(note)}>
                  <div className="note-header">
                    <div className="note-date">{formatDate(note.date)}</div>
                    <button 
                      className="favorite-button"
                      onClick={(e) => toggleFavorite(note.id, e)}
                    >
                      {note.isFavorite ? (
                        <Icon28Hearts2 fill="#ff0e0e" />
                      ) : (
                        <Icon28Hearts2Outline fill="rgba(255,255,255,0.6)" />
                      )}
                    </button>
                  </div>
                  <div className="note-title">{note.title}</div>
                  <div className="note-text-preview">{truncateText(note.text)}</div>
                </div>
              ))}
            </div>
          )}
        </Div>
      </div>
      <Footer currentTab="history" />
    </>
  );
};