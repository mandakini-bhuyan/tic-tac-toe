import { useState } from "react";

export default function Player({
  symbol,
  isActive,
  playerName,
  onPlayerNameChange,
}) {
  const [isEditing, setisEditing] = useState(false);

  function handleEditClick() {
    setisEditing((editing) => !editing);
  }

  function handleChange(event) {
    onPlayerNameChange(event.target.value);
  }

  function handleBlur(event) {
    onPlayerNameChange(event.target.value);
    setisEditing(false);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;

  if (isEditing) {
    editablePlayerName = (
      <input
        type="text"
        required
        value={playerName}
        onChange={handleChange}
        onBlur={handleBlur}
      />
    );
  }

  return (
    <li className={isActive ? "active" : "undefined"}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
