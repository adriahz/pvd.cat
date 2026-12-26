import { contact } from './content';

export default function Legal({ privacy }: { privacy: boolean }) {
  return (
    <article className="wrap section prose">
      <p className="eyebrow">PVD Enginyeria</p>
      <h1>{privacy ? 'Privacitat i galetes' : 'Avís legal'}</h1>
      <h2>{privacy ? 'Responsable del tractament' : 'Titular del web'}</h2>
      <p>
        {contact.company} · NIF B55344337
        <br />
        {contact.address}
        <br />
        <a href={'mailto:' + contact.email}>{contact.email}</a> · <a href={contact.phone}>{contact.tel}</a>
      </p>
      {privacy ? (
        <>
          <h2>Quan ens contactes</h2>
          <p>
            Fem servir el nom, les dades de contacte i la informació que ens facilites per respondre’t i
            preparar el pressupost que ens demanis. La base és la gestió de les mesures prèvies a la
            contractació o, per a consultes generals, l’interès legítim a atendre-les.
          </p>
          <p>
            Necessitem un mitjà de contacte per poder respondre. Conservem la informació mentre atenem la
            consulta i, si escau, durant els terminis exigibles per obligacions legals o possibles
            reclamacions. Si ens envies una factura, pots tapar les dades bancàries.
          </p>
          <h2>Proveïdors i navegació</h2>
          <p>
            El web no instal·la galetes pròpies ni incorpora publicitat, analítica o formularis. Els enllaços
            de correu i telèfon obren l’aplicació del teu dispositiu.
          </p>
          <p>
            Els proveïdors d’allotjament i correu poden tractar les dades necessàries per prestar els seus
            serveis. GitHub Pages registra adreces IP per motius de seguretat. Consulta la{' '}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
              política de privacitat de GitHub
            </a>{' '}
            per conèixer el tractament dels registres i les garanties de les transferències internacionals.
            També podem comunicar dades quan la llei ho exigeixi.
          </p>
          <h2>Els teus drets</h2>
          <p>
            Pots demanar accés, rectificació, supressió, oposició, limitació i portabilitat quan correspongui
            escrivint a <a href={'mailto:' + contact.email}>{contact.email}</a>. També pots presentar una
            reclamació a l’<a href="https://www.aepd.es/">Agència Espanyola de Protecció de Dades</a>.
          </p>
        </>
      ) : (
        <>
          <p>Registre Mercantil de Girona, tom 3243, foli 26, secció 8, full GI-65734, inscripció 1.</p>
          <h2>Continguts i projectes</h2>
          <p>
            Aquest web presenta els serveis de PVD Enginyeria. Les dades de cada projecte descriuen una
            instal·lació concreta. Per determinar les prestacions i el preu d’una altra instal·lació cal un
            estudi específic.
          </p>
          <p>
            Els textos, les imatges i les marques pertanyen als seus titulars. Si vols reutilitzar materials,
            posa’t en contacte amb nosaltres.
          </p>
          <h2>Dades personals</h2>
          <p>
            Consulta la <a href="/privacitat/">política de privacitat i galetes</a>.
          </p>
        </>
      )}
    </article>
  );
}
