# Sportvault Coach — Design System

Pakotettu dark mode. Tausta `#000000`, brändiväri neonvihreä `#00FF41`.

## Kultainen sääntö

**Neonvihreä (`--primary`) = klikattava / brändi.**

Käytä primaryä vain:
- CTA-napit ja linkit
- Navigaation aktiivinen tila
- Fokusrenkaat
- Latausindikaattorit
- Interaktiivinen valinta (esim. listarivin highlight)

Älä käytä primaryä datan merkitykseen (nousu, ennätys, aktiivinen asiakas, matala RPE).

## Semanttinen datapaletti

| Token | Hex | Merkitys |
|---|---|---|
| `--positive` | `#34D399` | Nousu, suoritettu, aktiivinen, matala kuormitus, ennätys |
| `--caution` | `#FBBF24` | Huomio, tauolla, ohjelmasta jäljessä, RPE 7, volyymipiikki |
| `--warning` | `#FB923C` | Deload/kevennys, lasku, RPE 8 |
| `--critical` | `#F87171` | RPE 9+, ylikuormitus, ohjelma jumissa |
| `--info` | `#38BDF8` | Jaksot, viikot, aika, muistiinpanot |
| `--destructive` | `#FF453A` | Virheet ja destruktiiviset toiminnot (poisto) |

Vakavuusramppi: `caution → warning → critical`.

### Tailwind-luokat

```
text-positive  bg-positive/10  border-positive/30  ring-positive/20
text-caution   bg-caution/10   ...
text-warning   bg-warning/10   ...
text-critical  bg-critical/10  ...
text-info      bg-info/10      ...
```

## Pinta- ja viivaskaala

| Token | Käyttö |
|---|---|
| `--surface-1` | Paneeli, glass-panel |
| `--surface-2` | Hover, chip, kohotettu |
| `--surface-3` | Valittu, aktiivinen |
| `--zebra` | Ryhmäraidoitus taulukoissa |
| `--line-subtle` | Hienovaraiset erottimet |
| `--line` | Korostettu reunus |

Älä käytä ad hoc -arvoja kuten `bg-white/[0.015]` tai `border-white/8`.

## Typografia

- Fonttialaraja **11px** (`text-[11px]`). Ei `text-[9px]`.
- `text-[10px]` sallittu vain **UPPERCASE**-sarakeotsikoissa / labellabeissa, joissa `tracking-wider`.
- Sarakeotsikot: `text-muted-strong`
- Metateksti: `text-muted-foreground` (60 % valkoista)
- Numerot: `tabular-nums`

## Numerohierarkia taulukoissa

Käytä `MetricCell`-komponenttia (`src/components/ui/metric-cell.tsx`):

| emphasis | Käyttö | Ulkoasu |
|---|---|---|
| `primary` | Paino | `text-base font-bold` |
| `secondary` | Toistot | `text-sm font-semibold` |
| `derived` | e1RM | `text-sm text-muted-foreground` |

## StatusChip

`src/components/ui/status-chip.tsx` — variantit:
`positive | caution | warning | critical | info | neutral | brand`

Käytä badgeille ja chipeille. Attention-syyt: `src/lib/attention-styles.ts`
(vakavuus värillä, kategoria ikonilla).

## RPE

`src/lib/rpe.ts` käyttää semanttisia tokeneita:
- ≤ 6.5 → positive
- 7–7.5 → caution
- 8–8.5 → warning
- ≥ 9 → critical

Taulukoissa käytä `RpeBadge` kokoa `sm` (`h-6`).

## Taulukot

`src/components/ui/table.tsx`:
- `density`: `comfortable` | `compact`
- `TableHeader sticky`
- `TableRow emphasis`: `default | group-start | highlight | zebra`

Referenssitoteutus: `WorkoutHistoryTimeline.tsx`.

## Saavutettavuus

Väri ei koskaan yksin kanna merkitystä. Jokaisella värikoodatulla tilalla on ikoni tai teksti:
- Trendi → nuoli
- Ennätys → Trophy
- Deload → BatteryLow
- RPE → RIR-teksti KPI:ssä

## Kaaviot

Yhteinen teema: `src/lib/charts/theme.ts`. Datasarjat tokeneista, ei kovakoodatuista hexeistä.
