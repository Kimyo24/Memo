# Per Betta — Memory

Memory romantico con 10 coppie di fotografie, musica, contatore dei tentativi, animazioni e sorpresa finale. È un sito statico: nessuna libreria esterna, installazione o servizio backend.

## Pubblicazione su GitHub e Vercel
1. Estrai lo ZIP.
2. Crea un repository GitHub (preferibilmente **Private** per le foto personali).
3. Carica tutti i file direttamente nella radice del repository, senza creare cartelle. index.html, style.css, game.js, le fotografie, il brano e vercel.json devono essere nello stesso livello.
4. Su Vercel, seleziona Add New → Project e importa il repository.
5. Seleziona il preset Other, lascia vuoti Build Command e Output Directory (oppure usa il valore predefinito) e premi Deploy.
6. Apri l'URL del deployment, quindi premi Inizia a giocare. Su iPhone e altri dispositivi l'audio parte dopo il tocco.

## WhatsApp
Il pulsante finale apre la schermata WhatsApp con testo precompilato, da inviare scegliendo il contatto. Se vuoi che apra direttamente il tuo numero, modifica il link in index.html aggiungendo il numero completo di prefisso internazionale dopo https://wa.me/ (senza il simbolo +), prima di ?text=.

## Privacy e musica
Il progetto usa le fotografie e il file audio personali forniti. Le immagini sono ottimizzate e prive di metadati incorporati. Il sito non raccoglie dati né utilizza servizi di tracking. È impostato per non essere indicizzato, ma questo non equivale a protezione con password: un deployment pubblico può essere aperto da chiunque ne conosca il link. Prima di pubblicarlo, assicurati di avere il consenso per le foto e i diritti necessari per la diffusione del brano.
