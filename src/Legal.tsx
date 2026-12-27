import { Fragment, type ReactNode } from 'react';
import { contact, general } from './content';

const mail = <a href={'mailto:' + contact.email}>{contact.email}</a>;

/** Text amb enllaços `[text](adreça)` i la marca `{correu}`, sense HTML. */
function inline(text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)\s]+\)|\{correu\})/).map((part, i) => {
    if (part === '{correu}') return <Fragment key={i}>{mail}</Fragment>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!link) return part;
    return (
      <a key={i} href={link[2]}>
        {link[1]}
      </a>
    );
  });
}

export default function Legal({ privacy }: { privacy: boolean }) {
  const text = privacy ? general.legal.privacy : general.legal.notice;
  return (
    <article className="wrap section prose">
      <p className="eyebrow">{general.brand.name}</p>
      <h1>{privacy ? 'Privacitat i galetes' : 'Avís legal'}</h1>
      <h2>{privacy ? 'Responsable del tractament' : 'Titular del web'}</h2>
      <p>
        {contact.company} · NIF {contact.nif}
        <br />
        {contact.address}
        <br />
        {mail} · <a href={contact.phone}>{contact.tel}</a>
      </p>
      {text.split(/\n{2,}/).map((block, i) =>
        block.startsWith('## ') ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i}>{inline(block)}</p>,
      )}
    </article>
  );
}
