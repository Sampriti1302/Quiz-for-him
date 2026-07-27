import { HIDDEN_MESSAGE, MESSAGE_BG } from "../data/content.js";
import "./HiddenMessageModal.css";

export default function HiddenMessageModal({ onClose }) {
  return (
    <div className="message-overlay">
      <div
        className="message-panel"
        style={{ backgroundImage: `url(${MESSAGE_BG})` }}
      >
        <div className="message-scrim">
          <button type="button" className="message-close" onClick={onClose} aria-label="Close">
            ×
          </button>
          <div className="message-scroll">
            {HIDDEN_MESSAGE.split("\n").map((line, i) => (
              <p key={i}>{line || "\u00A0"}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
