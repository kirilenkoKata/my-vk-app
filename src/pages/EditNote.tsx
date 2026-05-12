

import { Div, Title, Textarea, Button, Text, Input } from "@vkontakte/vkui";
import { Footer } from "../components/Footer";
import { useRouteNavigator, useParams } from "@vkontakte/vk-mini-apps-router";
import { useState, useEffect } from "react";

interface Note {
  id: number;
  title: string;
  text: string;
  date: string;
  isFavorite: boolean;
}

export const EditNote = () => {
  const routeNavigator = useRouteNavigator();
  const params = useParams();
  const id = params?.id;
  const [noteTitle, setNoteTitle] = useState("");
  const [noteText, setNoteText] = useState("");
  const [originalNote, setOriginalNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes && id) {
      const notes: Note[] = JSON.parse(savedNotes);
      const note = notes.find(n => n.id === parseInt(id));
      if (note) {
        setOriginalNote(note);
        setNoteTitle(note.title);
        setNoteText(note.text);
      }
    }
  }, [id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Обработчик изменения заголовка с ограничением 50 символов
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 50) {
      setNoteTitle(value);
    }
  };

  const handleSave = () => {
    if (noteTitle.trim() && noteText.trim() && originalNote && id) {
      const savedNotes = localStorage.getItem("notes");
      if (savedNotes) {
        const notes: Note[] = JSON.parse(savedNotes);
        const updatedNotes = notes.map(note => 
          note.id === parseInt(id) 
            ? { 
                ...note, 
                title: noteTitle.trim(),
                text: noteText.trim(), 
                date: new Date().toISOString() 
              }
            : note
        );
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
        setIsEditing(false);
        const updatedNote = updatedNotes.find(n => n.id === parseInt(id));
        if (updatedNote) {
          setOriginalNote(updatedNote);
        }
      }
    }
  };

  const handleDelete = () => {
    if (id) {
      const savedNotes = localStorage.getItem("notes");
      if (savedNotes) {
        let notes: Note[] = JSON.parse(savedNotes);
        notes = notes.filter(note => note.id !== parseInt(id));
        localStorage.setItem("notes", JSON.stringify(notes));
        routeNavigator.push("/all-notes");
      }
    }
  };

  if (!originalNote) {
    return (
      <>
        <div className="edit-note-page">
          <div className="page-header">
            <Title level="2" style={{ color: "white", margin: 0 }}>
              Заметка не найдена
            </Title>
            <div style={{ width: 28 }} />
          </div>
        </div>
        <Footer currentTab="history" />
      </>
    );
  }

  return (
    <>
      <div className="edit-note-page">
        <div className="page-header">
          <Title level="2" style={{ color: "white", margin: 0 }}>
            {isEditing ? "Редактирование" : "Моя история"}
          </Title>
          <div style={{ width: 28 }} />
        </div>

        <Div className="edit-note-content">
          {!isEditing ? (
            // Режим просмотра
            <>
              <div className="note-detail-title">{originalNote.title}</div>
              <div className="note-detail-date">{formatDate(originalNote.date)}</div>
               <div className="note-detail-actions">
                <button className="detail-action-button edit" onClick={() => setIsEditing(true)}>
                  <span>Изменить</span>
                </button>
                <button className="detail-action-button delete" onClick={handleDelete}>
                  <span>Удалить</span>
                </button>
              </div>
              <div className="note-detail-text">{originalNote.text}</div>
            </>
          ) : (
            // Режим редактирования
            <>
              <div className="note-labels">
                <Text className="label-text">РЕДАКТИРОВАНИЕ</Text>
                <div className="label-divider"></div>
              </div>

              <Input
                className="story-title"
                placeholder="ЗАГОЛОВОК..."
                value={noteTitle}
                onChange={handleTitleChange}
              />

              <Textarea
                className="story-textarea"
                placeholder="Начните писать свою историю...."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />

              <Button
                mode="primary"
                className="save-button"
                onClick={handleSave}
                disabled={!noteTitle.trim() || !noteText.trim()}
              >
                СОХРАНИТЬ
              </Button>

              <Button
                mode="secondary"
                className="delete-button"
                onClick={handleDelete}
              >
                УДАЛИТЬ 
              </Button>
            </>
          )}
        </Div>
      </div>
      <Footer currentTab="history" />
    </>
  );
};