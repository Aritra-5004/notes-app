import React, { useState } from "react";

function Filter({ setNotes }) {
  const [title, setTitle] = useState("");
  const [showUpcomingOnly, setShowUpcomingOnly] = useState(false);

  function handleFilter(e) {
    e.preventDefault();

    const notes = JSON.parse(localStorage.getItem("Notes"));

    const filteredNotes = notes.filter((note) => {
      let matchesTitle = true;
      let matchesReminder = true;

      // Filter by title if provided
      if (title) {
        matchesTitle = note.title.match(title);
      }

      // Filter by upcoming reminders if selected
      if (showUpcomingOnly) {
        if (!note.reminderDate) {
          matchesReminder = false;
        } else {
          const today = new Date();
          const reminder = new Date(note.reminderDate);
          today.setHours(0, 0, 0, 0);
          reminder.setHours(0, 0, 0, 0);
          matchesReminder = reminder >= today;
        }
      }

      return matchesTitle && matchesReminder;
    });

    setNotes(filteredNotes);
  }

  function handleReset() {
    setTitle("");
    setShowUpcomingOnly(false);
    const notes = JSON.parse(localStorage.getItem("Notes")) || [];
    setNotes(notes);
  }

  return (
    <div className="flex flex-col gap-4">
      <form className="flex gap-5" onSubmit={(e) => handleFilter(e)}>
      <label
        htmlFor="default-search"
        className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
      >
        Search
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <svg
            className="w-4 h-4 text-gray-500 dark:text-gray-400"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>
        <input
          type="search"
          id="default-search"
          className="block   min-w-[300px] p-4 pl-10 text-sm text-gray-500 border border-gray-300 rounded-lg bg-gray-50 outline-none  focus:border-yellow-500 "
          placeholder="Search notes by Title"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="submit"
          className="text-white absolute right-2.5 bottom-2.5   font-bold bg-yellow-400 hover:bg-yellow-500 focus:ring-4 focus:outline-none focus:ring-yellow-300 rounded-lg text-sm px-4 py-2"
        >
          Search
        </button>
      </div>
      <button
        type="button"
        onClick={handleReset}
        className="text-gray-600 bg-gray-200 hover:bg-gray-300 focus:ring-4 focus:outline-none focus:ring-gray-300 rounded-lg text-sm px-4 py-2"
      >
        Reset
      </button>
    </form>
    
    {/* Upcoming reminders filter */}
    <div className="flex items-center gap-3">
      <input
        type="checkbox"
        id="upcoming-reminders"
        checked={showUpcomingOnly}
        onChange={(e) => {
          setShowUpcomingOnly(e.target.checked);
          // Auto-apply filter when checkbox changes
          const notes = JSON.parse(localStorage.getItem("Notes")) || [];
          const filteredNotes = notes.filter((note) => {
            let matchesTitle = true;
            let matchesReminder = true;

            if (title) {
              matchesTitle = note.title.match(title);
            }

            if (e.target.checked) {
              if (!note.reminderDate) {
                matchesReminder = false;
              } else {
                const today = new Date();
                const reminder = new Date(note.reminderDate);
                today.setHours(0, 0, 0, 0);
                reminder.setHours(0, 0, 0, 0);
                matchesReminder = reminder >= today;
              }
            }

            return matchesTitle && matchesReminder;
          });
          setNotes(filteredNotes);
        }}
        className="w-4 h-4 text-yellow-600 bg-gray-100 border-gray-300 rounded focus:ring-yellow-500"
      />
      <label htmlFor="upcoming-reminders" className="text-sm font-medium text-gray-700">
        🔔 Show only upcoming reminders
      </label>
    </div>
  </div>
  );
}

export default Filter;
