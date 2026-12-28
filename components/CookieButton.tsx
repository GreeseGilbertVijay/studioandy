"use client";
export default function CookieButton() {
  return (
    <button type="button" className="linkish" onClick={() => dispatchEvent(new Event("open-cookie-settings"))}>
      Cookie settings
    </button>
  );
}
