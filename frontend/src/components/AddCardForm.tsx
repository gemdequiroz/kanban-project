"use client";

import { FormEvent, useState } from "react";

type AddCardFormProps = {
  columnId: string;
  onAdd: (columnId: string, title: string, details: string) => void;
};

export function AddCardForm({ columnId, onAdd }: AddCardFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const reset = () => {
    setTitle("");
    setDetails("");
    setOpen(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }
    onAdd(columnId, trimmedTitle, details.trim());
    reset();
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-testid={`add-card-toggle-${columnId}`}
        className="mt-2 w-full rounded-lg border border-dashed border-accent-pink/50 px-3 py-2 text-sm font-medium text-accent-pink transition-colors hover:border-accent-yellow hover:bg-accent-yellow/15"
      >
        Add card
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-testid={`add-card-form-${columnId}`}
      className="mt-2 space-y-2 rounded-lg border border-blue-primary/20 bg-white p-3 shadow-sm"
    >
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        data-testid={`add-card-title-${columnId}`}
        className="w-full rounded-md border border-gray-text/30 px-2 py-1.5 text-sm text-dark-navy outline-none focus:border-blue-primary focus:ring-1 focus:ring-blue-primary"
        autoFocus
      />
      <textarea
        placeholder="Details"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        data-testid={`add-card-details-${columnId}`}
        rows={2}
        className="w-full resize-none rounded-md border border-gray-text/30 px-2 py-1.5 text-sm text-dark-navy outline-none focus:border-blue-primary focus:ring-1 focus:ring-blue-primary"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          data-testid={`add-card-submit-${columnId}`}
          className="rounded-md bg-gradient-to-r from-accent-yellow to-accent-pink px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Add
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-md px-3 py-1.5 text-sm text-gray-text transition-colors hover:text-dark-navy"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
