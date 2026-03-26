import { useState } from "react";

interface Props {
  addTodo: (text: string) => void;
}

export default function TodoInput({ addTodo }: Props) {
  const [text, setText] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
      <input
        type="text"
        placeholder="Ajouter une tâche..."
        className="input input-bordered w-full"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="btn btn-primary">Ajouter</button>
    </form>
  );
}