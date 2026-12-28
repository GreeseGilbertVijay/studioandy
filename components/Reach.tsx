import { contact } from "@/content/site";

/** Phone and Instagram links, used in the contact section, the footer and the 404 page. */
export default function Reach() {
  return (
    <ul className="reach">
      <li>
        <a href={`tel:${contact.phone.replace(/\s/g, "")}`} aria-label={`Call ${contact.phone}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.600 2.500 9.800 3l1.500 4.600-2.200 1.900a13 13 0 0 0 5.400 5.400l1.900-2.200 4.600 1.500.5 3.200c.1 2-1.500 3.600-3.500 3.600C9.500 21 3 14.500 3 6c0-2 1.600-3.600 3.600-3.500z" /></svg>
          {contact.phone}
        </a>
      </li>
      <li>
        <a href={contact.instagram} target="_blank" rel="noopener" aria-label={`Instagram ${contact.instagramName} (opens in a new tab)`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.500" /><circle cx="12" cy="12" r="4.200" /><circle cx="17.200" cy="6.800" r=".7" fill="currentColor" /></svg>
          {contact.instagramName}
        </a>
      </li>
    </ul>
  );
}
