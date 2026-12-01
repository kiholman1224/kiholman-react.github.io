import { useState } from "react";
import { push, ref, serverTimestamp } from "firebase/database";
import { db } from "../firebase/config.js";
import { useAuth } from "../context/AuthContext.js";
import useAsyncAction from "../hooks/useAsyncAction.js";
import PageIntro from "../components/PageIntro.jsx";
import FormField from "../components/FormField.jsx";
import StatusMessage from "../components/StatusMessage.jsx";

const CONTACTS_PATH = "contacts";
const MAX_MESSAGE_LENGTH = 1000;

// Contact Us: saves each message to Firebase under /contacts and confirms
// to the user once the database has stored it.
export default function ContactPage() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState(user?.email ?? "");
  const [message, setMessage] = useState("");
  const { status, isWorking, run } = useAsyncAction();

  async function handleSubmit(event) {
    event.preventDefault();
    const entry = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      uid: user.uid,
      sentAt: serverTimestamp(),
    };
    const succeeded = await run(() => push(ref(db, CONTACTS_PATH), entry), {
      loading: "Sending your message…",
      success: `Thanks, ${entry.name}! Your message was received and saved.`,
    });
    if (succeeded) {
      setName("");
      setMessage("");
    }
  }

  return (
    <>
      <PageIntro
        title="Contact Us"
        lead="Is there something you think should be changed or improved? I'd love to hear from you!"
      />

      <section className="panel contact-panel" aria-labelledby="form-heading">
        <h2 id="form-heading">Send a Message</h2>
        <p className="field-hint">All fields are required. You'll see a confirmation once it's saved.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <FormField
            label="Name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <FormField
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <FormField
            label="Message"
            hint={`${message.length} / ${MAX_MESSAGE_LENGTH} characters`}
            multiline
            rows={6}
            maxLength={MAX_MESSAGE_LENGTH}
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <StatusMessage {...status} />
          <button type="submit" disabled={isWorking}>
            {isWorking ? "Sending…" : "Send Message"}
          </button>
        </form>
      </section>
    </>
  );
}
