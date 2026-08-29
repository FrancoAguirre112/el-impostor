# El Impostor

Juego del impostor para jugar **desde un solo celular**, pasándolo de mano en mano.
Next.js 16 (App Router) + Tailwind v4. Todo client-side, sin backend.

## Cómo se juega

1. **Config**: cargás los nombres, elegís cuántos impostores hay, qué categorías entran
   y cuánto dura la ronda.
2. **Reparto**: el celu va pasando. Cada uno toca "Soy X" y **desliza para arriba** para
   ver su carta. Si suelta antes de la mitad, se vuelve a tapar. El impostor ve la
   categoría y **dos pistas** de la palabra para poder chamuyar (se puede apagar).
3. **Ronda**: se muestra quién arranca y corre el reloj. Cada uno tira una palabra
   relacionada sin cantar la posta.
4. **Votación**: se marcan tantos sospechosos como impostores haya y se revela.

## Categorías

Morfi, Lugares, Personajes, Jerga, Objetos, Situaciones y Fútbol: 40 palabras cada una,
con dos pistas por palabra. Todo vocabulario argentino. Se editan en `lib/words.ts`:

```ts
p("El tercer tiempo", "Después del partido", "Birra"),
```

En la pantalla de config, tocar una categoría cuando están todas prendidas deja **solo esa**;
después se suman o sacan de a una, y "Todas" vuelve al set completo.

## Comandos

```bash
npm run dev    # localhost:3000
npm run build
npm start
```

Para jugarlo en el celular estando en la misma red: `npx next dev -H 0.0.0.0` y entrar
desde el teléfono a `http://<ip-de-la-compu>:3000`.
