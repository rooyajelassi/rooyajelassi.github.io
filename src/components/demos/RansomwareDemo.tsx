import { useRef, useState } from "react";

type Stage = "idle" | "encrypting" | "encrypted" | "decrypted";

const STEPS = ["Reconnaissance", "Déploiement", "Chiffrement (AES-256)", "Encapsulation de clé (RSA-2048)", "Message de rançon"];

function toHex(buf: ArrayBuffer, max = 64): string {
  const bytes = Array.from(new Uint8Array(buf));
  const hex = bytes.map((b) => b.toString(16).padStart(2, "0")).join("");
  return hex.length > max ? hex.slice(0, max) + "…" : hex;
}

export function RansomwareDemo() {
  const [plaintext, setPlaintext] = useState("Voici les résultats du pentest du T3 — ne perdez pas ce fichier.");
  const [stage, setStage] = useState<Stage>("idle");
  const [ciphertextHex, setCiphertextHex] = useState("");
  const [wrappedKeyHex, setWrappedKeyHex] = useState("");
  const [recovered, setRecovered] = useState("");

  const keysRef = useRef({
    rsaPriv: null as CryptoKey | null,
    iv: null as Uint8Array | null,
    cipherBuf: null as ArrayBuffer | null,
    wrappedKeyBuf: null as ArrayBuffer | null,
  }).current;

  async function encrypt() {
    setStage("encrypting");
    const aesKey = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
    const rsaPair = await crypto.subtle.generateKey(
      { name: "RSA-OAEP", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
      true,
      ["encrypt", "decrypt"],
    );
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const cipherBuf = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: iv as BufferSource },
      aesKey,
      new TextEncoder().encode(plaintext),
    );
    const rawAes = await crypto.subtle.exportKey("raw", aesKey);
    const wrappedKeyBuf = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, rsaPair.publicKey, rawAes);

    keysRef.rsaPriv = rsaPair.privateKey;
    keysRef.iv = iv;
    keysRef.cipherBuf = cipherBuf;
    keysRef.wrappedKeyBuf = wrappedKeyBuf;

    setCiphertextHex(toHex(cipherBuf));
    setWrappedKeyHex(toHex(wrappedKeyBuf));
    setRecovered("");
    setStage("encrypted");
  }

  async function decrypt() {
    if (!keysRef.rsaPriv || !keysRef.cipherBuf || !keysRef.iv || !keysRef.wrappedKeyBuf) return;
    const rawAes = await crypto.subtle.decrypt({ name: "RSA-OAEP" }, keysRef.rsaPriv, keysRef.wrappedKeyBuf);
    const aesKey = await crypto.subtle.importKey("raw", rawAes, { name: "AES-GCM" }, false, ["decrypt"]);
    const plainBuf = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: keysRef.iv as BufferSource },
      aesKey,
      keysRef.cipherBuf,
    );
    setRecovered(new TextDecoder().decode(plainBuf));
    setStage("decrypted");
  }

  const stepIndex = stage === "idle" ? -1 : stage === "encrypting" ? 2 : 4;

  return (
    <div className="mt-5 rounded-lg border p-5 sm:p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-bg-raised)" }}>
      <p className="font-mono text-[0.68rem] font-semibold tracking-[0.14em] uppercase" style={{ color: "var(--color-accent)" }}>
        Démo en direct &middot; Web Crypto, dans votre navigateur uniquement &middot; rien ne quitte cet onglet
      </p>

      <ol className="mt-4 flex flex-wrap gap-x-1 gap-y-2 font-mono text-[0.65rem] tracking-wide uppercase">
        {STEPS.map((s, i) => (
          <li
            key={s}
            className="flex items-center gap-1 px-2 py-1"
            style={{
              color: i <= stepIndex ? "var(--color-bg)" : "var(--color-text-soft)",
              backgroundColor: i <= stepIndex ? "var(--color-accent)" : "transparent",
              border: i <= stepIndex ? "none" : "1px solid var(--color-border)",
            }}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block font-mono text-xs font-semibold tracking-wide uppercase" style={{ color: "var(--color-text-soft)" }}>
            Contenu de fichier d'exemple (le vôtre — tapez ce que vous voulez)
          </label>
          <textarea
            value={plaintext}
            onChange={(e) => setPlaintext(e.target.value)}
            aria-label="Contenu de fichier d'exemple à chiffrer"
            rows={3}
            disabled={stage === "encrypted" || stage === "decrypted"}
            className="w-full resize-none border p-2.5 font-mono text-xs"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-bg)", color: "var(--color-text)" }}
          />
          <div className="mt-2 flex gap-2">
            <button
              onClick={encrypt}
              disabled={stage === "encrypting"}
              className="rounded-md px-3 py-2 font-mono text-xs font-semibold tracking-wide uppercase disabled:opacity-50"
              style={{ backgroundColor: "var(--color-accent)", color: "#0a0a12" }}
            >
              {stage === "encrypting" ? "Chiffrement…" : "Simuler l'attaque"}
            </button>
            {(stage === "encrypted" || stage === "decrypted") && (
              <button
                onClick={decrypt}
                className="border-2 px-3 py-2 font-mono text-xs font-semibold tracking-wide uppercase"
                style={{ borderColor: "var(--color-accent)", color: "var(--color-accent)" }}
              >
                Récupérer avec la clé
              </button>
            )}
          </div>
        </div>

        <div
          className="rounded-md border p-3 font-mono text-[0.68rem] leading-relaxed break-all"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-bg-sunken)", color: "var(--color-text)", minHeight: "8.5rem" }}
        >
          {stage === "idle" && <p style={{ opacity: 0.55 }}>le texte chiffré apparaîtra ici…</p>}
          {stage === "encrypting" && <p style={{ opacity: 0.7 }}>génération de la paire de clés AES-256 + RSA-2048…</p>}
          {(stage === "encrypted" || stage === "decrypted") && (
            <>
              <p style={{ color: "var(--color-tag-amber)" }}>VOS FICHIERS ONT ÉTÉ CHIFFRÉS.</p>
              <p className="mt-1 opacity-80">texte chiffré AES-256-GCM :</p>
              <p className="opacity-90">{ciphertextHex}</p>
              <p className="mt-1.5 opacity-80">clé AES, encapsulée via RSA-2048-OAEP (détenue par l'attaquant) :</p>
              <p className="opacity-90">{wrappedKeyHex}</p>
              {stage === "decrypted" && (
                <>
                  <p className="mt-2 opacity-80">texte en clair récupéré :</p>
                  <p style={{ color: "var(--color-tag-green)" }}>{recovered}</p>
                </>
              )}
            </>
          )}
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed" style={{ color: "var(--color-text-soft)" }}>
        Le projet réel exécute cette chaîne d'attaque complète — y compris un serveur de commande et contrôle
        Flask en HTTPS — uniquement dans un laboratoire VirtualBox isolé du réseau, avec des TTPs cartographiées
        selon MITRE ATT&amp;CK. Ce panneau conserve les deux clés dans la mémoire de votre propre navigateur afin
        que vous puissiez voir l'aller-retour complet ; un véritable attaquant ne vous donne jamais que le
        verrou, jamais la clé.
      </p>
    </div>
  );
}
