/* App: mounts the design canvas with all 10 mockup artboards.
   Each artboard contains a phone mockup + an annotation rail beside it. */

// NOTE: the canvas component is exported as `DesignCanvas` (not DCCanvas).
const DCCanvas = window.DesignCanvas;
const {
  DCSection, DCArtboard,
  ARTBOARD_W, SCREEN_H, palette, phoneStyles, Rail,
  ScopriScreen, TaskDetailScreen, PaywallScreen, CreateTaskScreen,
  CandidatureScreen, ChatListScreen, ChatDetailScreen,
  ProfileScreen, PlansScreen, PublicProfileScreen,
} = window;

const PhoneWithRail = ({ Screen, title, items }) => (
  <div style={phoneStyles}>
    <Screen/>
    <Rail title={title} items={items}/>
  </div>
);

const App = () => (
  <DCCanvas storageKey="taskhub-audit-v1" background="#EEF0EC">

    <DCSection id="discover" title="Scoperta & feed">
      <DCArtboard id="scopri" label="01 · Scopri (home)" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={ScopriScreen}
          title="Hero compatto, 1 search bar, più task above the fold"
          items={[
            { tag: 'fix', text: 'Hero verde 280px → header 70px con saluto. Ricerca singola sticky.', where: 'HomePage.tsx · sezione hero' },
            { tag: 'fix', text: '5 voci nav → 4. "Pubblica" diventa FAB galleggiante coral.', where: 'Layout.tsx · BottomNav' },
            { tag: 'new', text: 'Sezione "Per te" con count: anchor di retention quotidiana.', where: 'HomePage.tsx · nuova lista' },
            { tag: 'fix', text: 'Card: 1 chip categoria + meta in muted. Border-left coral solo per Urgente.', where: 'HomeTaskCard.tsx' },
          ]}
        />
      </DCArtboard>

      <DCArtboard id="task-detail" label="02 · Dettaglio task" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={TaskDetailScreen}
          title="Trust frame in cima, 4 quick-fact, CTA ferma in fondo"
          items={[
            { tag: 'new', text: 'Identity card cliente con verifica + rating + tempo risposta. Standard di trust.', where: 'TaskDetailContent.tsx · header' },
            { tag: 'fix', text: 'Quick-fact grid 2×2: budget, zona, tempi, candidati. Sostituisce blocchi testuali.', where: 'TaskDetailContent.tsx · meta' },
            { tag: 'fix', text: 'CTA singola "Candidati" + IconButton chat. Niente concorrenza visiva.', where: 'TaskDetailContent.tsx · footer' },
          ]}
        />
      </DCArtboard>

      <DCArtboard id="create" label="03 · Crea task" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={CreateTaskScreen}
          title="Wizard 3 step, una decisione per schermata"
          items={[
            { tag: 'fix', text: '18KB di form in 1 pagina → wizard 3 step. Progress bar + autosave.', where: 'CreateTaskPage.tsx' },
            { tag: 'new', text: 'Microcopy in cima: spiega cosa fa un titolo "buono". Riduce drop-off.', where: 'CreateTaskPage.tsx · sub-title' },
            { tag: 'note', text: 'Categorie come pillole tap-target 44px. Niente dropdown nascosti.', where: 'forms/DropdownSelect.tsx' },
          ]}
        />
      </DCArtboard>
    </DCSection>

    <DCSection id="convert" title="Conversione · Premium">
      <DCArtboard id="paywall" label="04 · Paywall contestuale" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={PaywallScreen}
          title="Mostra il valore concreto: 'sei #7 su 12'"
          items={[
            { tag: 'new', text: 'Trigger contestuale dopo candidatura free. Valore visibile: posizione reale.', where: 'NEW · components/PaywallSheet.tsx' },
            { tag: 'fix', text: 'Niente "Smetti di sparire nella folla". Headline = numero della tua posizione.', where: 'Copy refresh' },
            { tag: 'new', text: 'Anteprima della lista come la vede il cliente. Prova visiva, non slogan.', where: 'NEW · paywall preview list' },
            { tag: 'fix', text: 'Una sola CTA "Inizia 7 giorni gratis". Annual/mensile spostato dopo trial.', where: 'PlansPage.tsx semplificato' },
          ]}
        />
      </DCArtboard>

      <DCArtboard id="plans" label="05 · Piani" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={PlansScreen}
          title="1 piano consigliato. Free e Pro come opzioni laterali"
          items={[
            { tag: 'fix', text: 'Da 376 righe e 3 piani equipollenti → 1 hero + 1 card Premium + 2 mini-card.', where: 'PlansPage.tsx · ristruttura' },
            { tag: 'fix', text: 'Rimosse review, FAQ, comparison table dalla pagina prezzi. Sposta in /aiuto.', where: 'PlansPage.tsx · split' },
            { tag: 'note', text: 'Pro usa "warning" non un nuovo "gold". Una scala in meno nella palette.', where: 'index.css · token cleanup' },
          ]}
        />
      </DCArtboard>
    </DCSection>

    <DCSection id="loop" title="Loop quotidiano · retention">
      <DCArtboard id="apps" label="06 · Candidature" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={CandidatureScreen}
          title="Quota visibile + tab + posizione live = motivi per tornare"
          items={[
            { tag: 'new', text: 'Barra "1/2 candidature" sempre visibile. Aggancio paywall low-friction.', where: 'ApplicationsPage.tsx · header' },
            { tag: 'new', text: 'Stato candidatura in chiaro: "Posizione 7 di 12" o "Vinta". Loop di retention.', where: 'ApplicationsPage.tsx · card' },
            { tag: 'fix', text: 'Tab Tutte/Attive/Vinte/Perse. No più filtri nascosti in dialog.', where: 'ApplicationsPage.tsx · tabs' },
          ]}
        />
      </DCArtboard>

      <DCArtboard id="chats" label="07 · Messaggi" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={ChatListScreen}
          title="Task linkato a ogni chat, badge non-letti accent"
          items={[
            { tag: 'fix', text: 'Lista compatta. Sotto al nome → titolo task linkato. Ricostruisce contesto.', where: 'ChatsPage.tsx' },
            { tag: 'note', text: 'Badge non-letti = unico uso del coral in lista. Crea gerarchia visiva immediata.', where: 'ChatUnreadBadge.tsx' },
          ]}
        />
      </DCArtboard>

      <DCArtboard id="chat-detail" label="08 · Chat dettaglio" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={ChatDetailScreen}
          title="Task pinnato in alto + smart action 'Pre-accordato'"
          items={[
            { tag: 'new', text: 'Pillola task fissa sotto header: zero confusione su quale lavoro state discutendo.', where: 'ChatDetailPage.tsx · top pin' },
            { tag: 'new', text: 'Smart suggestion "Conferma pre-accordo": riduce ghosting, migliora completion rate.', where: 'NEW · components/ChatSmartCTA.tsx' },
            { tag: 'fix', text: 'Bubbles ink-700 vs ink-100. Niente verde per i propri messaggi.', where: 'TaskChat.tsx' },
          ]}
        />
      </DCArtboard>
    </DCSection>

    <DCSection id="trust" title="Trust & profilo">
      <DCArtboard id="profile" label="09 · Profilo (proprio)" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={ProfileScreen}
          title="Identità + 3 stat chiave + upsell soft"
          items={[
            { tag: 'fix', text: '657 righe → struttura: identità · 3 stats · upsell · menu. Tutto sopra la piega.', where: 'ProfilePage.tsx · ristruttura' },
            { tag: 'fix', text: 'Badge medaglie 🥇🥈🥉 → chip "Verificato" + "4,8 (24)". Linguaggio adulto.', where: 'UserBadges.tsx · refactor' },
            { tag: 'new', text: 'Card Premium ink-900 nel profilo: upsell sempre presente ma elegante.', where: 'NEW · components/PremiumNudge.tsx' },
          ]}
        />
      </DCArtboard>

      <DCArtboard id="public" label="10 · Profilo candidato (visto dal cliente)" width={ARTBOARD_W} height={SCREEN_H + 40}>
        <PhoneWithRail
          Screen={PublicProfileScreen}
          title="Rating prominente, pitch, ultima recensione, 2 CTA"
          items={[
            { tag: 'fix', text: 'Rating 4,9 in big-display Fraunces. Numero = primo segnale di trust.', where: 'PublicProfilePage.tsx' },
            { tag: 'new', text: 'Pitch della candidatura citato in italics: dà voce al candidato, accorcia decisione.', where: 'NEW · sezione pitch' },
            { tag: 'fix', text: 'CTA principale "Assegna il task": rimuove un click dal flow di matching.', where: 'PublicProfilePage.tsx · footer' },
          ]}
        />
      </DCArtboard>
    </DCSection>

  </DCCanvas>
);

ReactDOM.createRoot(document.getElementById('canvas-root')).render(<App/>);
