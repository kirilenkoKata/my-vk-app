

// src/pages/CreateNote.tsx
import { Div, Title, Textarea, Button, Input } from "@vkontakte/vkui";
import { Footer } from "../components/Footer";
import { useRouteNavigator } from "@vkontakte/vk-mini-apps-router";
import { useState } from "react";

interface Note {
  id: number;
  title: string;
  text: string;
  date: string;
  isFavorite: boolean;
}

export const CreateNote = () => {
  const routeNavigator = useRouteNavigator();
  const [noteTitle, setNoteTitle] = useState("");
  const [noteText, setNoteText] = useState("");

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Ограничиваем заголовок 50 символами
    if (value.length <= 50) {
      setNoteTitle(value);
    }
  };

  const handleSave = () => {
    // Убрана проверка на заголовок, теперь сохраняем, даже если заголовок пустой
    if (noteText.trim()) {
      const savedNotes = localStorage.getItem("notes");
      const notes: Note[] = savedNotes ? JSON.parse(savedNotes) : [];
      
      // Если заголовок пустой, используем стандартный
      const finalTitle = noteTitle.trim() || "Без названия";
      
      const newNote: Note = {
        id: Date.now(),
        title: finalTitle,
        text: noteText.trim(),
        date: new Date().toISOString(),
        isFavorite: false,
      };
      
      notes.push(newNote);
      localStorage.setItem("notes", JSON.stringify(notes));
      routeNavigator.push("/all-notes");
    }
  };

  return (
    <>
      <div className="create-note-page">
        <div className="page-header">
          <Title level="2" style={{ color: "white", margin: 0 }}>
            Напиши новый сюжет
          </Title>
          <div style={{ width: 28 }} />
        </div>

        <Div className="create-note-content">
          <div className="title-input-wrapper">
            <Input
              className="story-title"
              placeholder="Заголовок...."
              value={noteTitle}
              onChange={handleTitleChange}
            />
            <div className="title-counter">{noteTitle.length}/50</div>
          </div>

          <Textarea
            className="story-textarea"
            placeholder="Начните писать свою историю....."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />

          <Button
            mode="primary"
            className="save-button"
            onClick={handleSave}
            disabled={!noteText.trim()} // Кнопка активна, если есть текст (заголовок не обязателен)
          >
            СОХРАНИТЬ
          </Button>
        </Div>
      </div>
      <Footer currentTab="create" />
    </>
  );
};