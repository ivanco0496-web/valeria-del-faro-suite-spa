import { useEffect, useRef, useState } from "react";
import bikeCutout from "./assets/bikes/bici-hotel.webp";
import brandIcon from "./assets/hotel/valeria-del-faro-icon.png";
import { useReducedMotion } from "./useReducedMotion.js";

/*
  Alquiler de bicicletas: sello en la portada, anuncio de lanzamiento con cuenta
  regresiva, precios como boletos, los pasos y los recorridos desde el hotel
  sobre un mapa esquemático animado. El contenido está en hotel.bikes.
*/

// Mapa esquemático (400 × 520): el norte arriba y el mar a la derecha.
const HOTEL_AT = [262, 300];
const SPOTS = {
  golf: {
    at: [176, 92],
    path: "M262 300C262 272 218 270 182 258C132 242 110 202 122 166C134 134 176 124 176 92",
    label: { x: 176, y: 44, anchor: "middle" },
  },
  ostende: {
    at: [252, 192],
    path: "M262 300C250 280 270 252 258 230C250 216 252 204 252 192",
    label: { x: 230, y: 188, anchor: "end" },
  },
  carilo: {
    at: [196, 436],
    path: "M262 300C276 338 240 350 236 378C232 414 244 426 196 436",
    label: { x: 196, y: 474, anchor: "middle" },
  },
};
const PINES = [
  [96, 380], [132, 402], [72, 424], [146, 444], [108, 456], [56, 466],
  [138, 482], [252, 470], [268, 438], [40, 404], [118, 356], [86, 474],
];
const WAVES = [
  "M334 70q8-6 16 0t16 0", "M356 138q8-6 16 0t16 0", "M326 196q8-6 16 0t16 0",
  "M338 400q8-6 16 0t16 0", "M352 466q8-6 16 0t16 0",
];

function useCountdown(iso) {
  const target = new Date(iso).getTime();
  const [now, setNow] = useState(() => Date.now());
  const done = now >= target;

  useEffect(() => {
    if (done) return undefined;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [done]);

  const left = Math.max(0, target - now);
  return {
    done,
    days: Math.floor(left / 86_400_000),
    hours: Math.floor(left / 3_600_000) % 24,
    minutes: Math.floor(left / 60_000) % 60,
    seconds: Math.floor(left / 1000) % 60,
  };
}

// Se pone en true la primera vez que el elemento se ve.
function useSeen(ref, threshold = 0.3) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return seen;
}

function BikeShapes() {
  return (
    <>
      <circle cx="5.5" cy="16.5" r="4" />
      <circle cx="18.5" cy="16.5" r="4" />
      <path d="M5.5 16.5 9.2 9.8h6.3l3 6.7M9.2 9.8l2.8 6.7 3.5-6.7M7.6 8h3.2M14.2 7h2.8l-1 2.8" />
    </>
  );
}

function BikeGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <BikeShapes />
    </svg>
  );
}

// Sello redondo que gira en la portada (en pantallas anchas).
export function BikeStamp({ bikes }) {
  const { done } = useCountdown(bikes.availableFrom);
  const ring = done
    ? "BICIS PARA HUÉSPEDES · YA DISPONIBLES ·"
    : `BICIS PARA HUÉSPEDES · DESDE EL ${bikes.shortDate.toUpperCase()} ·`;
  const label = done
    ? "Alquiler de bicis para huéspedes, ya disponible. Ver la promoción"
    : `Bicis para huéspedes desde el ${bikes.shortDate}. Ver la promoción`;

  return (
    <a className="bike-stamp" href="#bicis" aria-label={label}>
      <svg className="bike-stamp__face" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <circle className="bike-stamp__disc" cx="100" cy="100" r="98" />
        <circle className="bike-stamp__ring" cx="100" cy="100" r="62" />
        <g className="bike-stamp__spin">
          <path id="bike-stamp-path" d="M100 22a78 78 0 1 1-0.1 0z" fill="none" />
          <text>
            <textPath href="#bike-stamp-path" textLength="484" lengthAdjust="spacing">
              {ring}
            </textPath>
          </text>
        </g>
      </svg>
      <span className="bike-stamp__core" aria-hidden="true">
        <BikeGlyph />
        <strong>{done ? "alquilá" : "nuevo"}</strong>
      </span>
    </a>
  );
}

// La misma novedad como píldora, para celulares y pantallas angostas.
export function BikePill({ bikes }) {
  const { done } = useCountdown(bikes.availableFrom);
  return (
    <a className="bike-pill" href="#bicis">
      <BikeGlyph />
      <span>
        <strong>Nuevo:</strong>{" "}
        {done ? "alquiler de bicis para huéspedes" : `bicis para huéspedes desde el ${bikes.shortDate}`}
      </span>
    </a>
  );
}

function Countdown({ count, dateLabel }) {
  const tiles = [
    ["días", count.days],
    ["horas", count.hours],
    ["min", count.minutes],
    ["seg", count.seconds],
  ];

  return (
    <div
      className="bikes__countdown"
      role="timer"
      aria-label={`Faltan ${count.days} días y ${count.hours} horas para el ${dateLabel}`}
    >
      <p>
        Disponibles desde el <strong>{dateLabel}</strong>
      </p>
      <ul aria-hidden="true">
        {tiles.map(([unit, value]) => (
          <li key={unit}>
            <span key={value} className="bikes__digit">
              {String(value).padStart(2, "0")}
            </span>
            <small>{unit}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

// El anuncio: la bici llega rodando, la cuenta regresiva, precios y pasos.
export function BikeLaunch({ bikes }) {
  const count = useCountdown(bikes.availableFrom);
  const stageRef = useRef(null);
  const riding = useSeen(stageRef);

  return (
    <section className="section bikes" id="bicis" aria-labelledby="bicis-titulo">
      <div className="bikes__launch">
        <div className="bikes__scenery" aria-hidden="true">
          <span className="bikes__pines" />
        </div>
        <div className="bikes__copy" data-reveal>
          <p className="bikes__flag">
            <img src={brandIcon} alt="" />
            {count.done ? "Ya disponible" : "Nuevo"} · {bikes.audience}
          </p>
          <h2 id="bicis-titulo">
            {bikes.title[0]} <em>{bikes.title[1]}</em>
          </h2>
          <p className="bikes__lead">{bikes.lead}</p>
          {count.done ? (
            <p className="bikes__ready">Ya están en el hotel: elegí la tuya y salí a pedalear.</p>
          ) : (
            <Countdown count={count} dateLabel={bikes.dateLabel} />
          )}
          <div className="action-row">
            <a className="button button-light" href={bikes.whatsappHref} target="_blank" rel="noreferrer">
              Quiero mi bici
            </a>
            <a className="button button-ghost" href="#recorridos">
              Ver recorridos
            </a>
          </div>
        </div>
        <div className="bikes__stage" ref={stageRef} data-ride={riding ? "riding" : "waiting"}>
          <div className="bikes__rider">
            <img
              className="bikes__bike"
              src={bikeCutout}
              alt="Bicicleta de montaña rodado 29 color verde agua, con suspensión delantera y frenos a disco"
              width="584"
              height="378"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="bikes__road" aria-hidden="true" />
          <ul className="bikes__specs">
            {bikes.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bikes__fares" data-reveal>
        <div className="bikes__fares-head">
          <h3>Elegí cuánto pedalear</h3>
          <p>
            {bikes.audience} · {bikes.includes.toLowerCase()}.
          </p>
        </div>
        <ul className="bikes__tickets">
          {bikes.prices.map((fare) => (
            <li className="bike-ticket" key={fare.label}>
              <span>{fare.label}</span>
              <strong>{fare.price}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="bikes__how" data-reveal>
        <ol className="bikes__steps">
          {bikes.steps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true">{i + 1}</span>
              <p>
                <strong>{step.title}</strong> {step.text}
              </p>
            </li>
          ))}
        </ol>
        <div className="bikes__routine">
          <h3>{bikes.routine.title}</h3>
          <p>{bikes.routine.text}</p>
          <ul>
            {bikes.routine.moments.map((moment) => (
              <li key={moment.when}>
                <strong>{moment.when}</strong> {moment.how}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SpotIcon({ id }) {
  if (id === "golf") return <path d="M-3 8V-8l10 4-10 4M-8 8H8" />;
  if (id === "ostende") return <path d="M-8 8V-2L0-8l8 6V8ZM-2.5 8V2h5v6" />;
  return <path d="M0-9 6-1H3l5 7H-8l5-7H-6ZM0 6v4" />;
}

function RouteMap({ routes, active, onSelect }) {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const riderRef = useRef(null);
  const seen = useSeen(wrapRef, 0.4);
  const reduced = useReducedMotion();

  // La bicicleta recorre el camino elegido desde el hotel.
  useEffect(() => {
    const path = pathRef.current;
    const rider = riderRef.current;
    if (!path || !rider) return undefined;
    const length = path.getTotalLength();
    const place = (t) => {
      const point = path.getPointAtLength(length * t);
      rider.setAttribute("transform", `translate(${point.x} ${point.y})`);
    };
    if (reduced) {
      place(1);
      return undefined;
    }
    place(0);
    if (!seen) return undefined;
    let frame = 0;
    const start = performance.now();
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 2600));
      place(ease(t));
      if (t < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [active, seen, reduced]);

  return (
    <div className="bike-map" ref={wrapRef} data-seen={seen}>
      <svg
        viewBox="0 0 400 520"
        role="img"
        aria-label={`Mapa esquemático desde el hotel en Valeria del Mar: ${routes
          .map((route) => `${route.place} a ${route.km}`)
          .join(", ")}.`}
      >
        <path className="bike-map__sea" d="M300 0C292 70 326 140 306 220C288 296 332 372 312 452C304 486 312 504 308 520H400V0Z" />
        <path className="bike-map__sand" d="M300 0C292 70 326 140 306 220C288 296 332 372 312 452C304 486 312 504 308 520" />
        {WAVES.map((d, i) => (
          <path key={d} className="bike-map__wave" style={{ animationDelay: `${i * -0.9}s` }} d={d} />
        ))}
        <path className="bike-map__street" d="M0 130L292 156M0 252L296 274M0 352L286 372M18 520L168 0M104 520L268 40" />
        <text className="bike-map__sea-name" transform="translate(364 290) rotate(90)" textAnchor="middle">
          Mar Argentino
        </text>
        <g className="bike-map__north" transform="translate(30 34)">
          <path d="M0-14 7 8 0 4-7 8Z" />
          <text y="24" textAnchor="middle">N</text>
        </g>
        <g className="bike-map__hills">
          <path d="M92 134q22-28 44 0M126 130q18-20 36 0M206 120q20-26 40 0M58 100q18-18 36 0" />
        </g>
        <g className="bike-map__pines">
          {PINES.map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y - 17}l8 12h-4l7 11h-9v6h-4v-6h-9l7-11h-4z`} />
          ))}
        </g>

        {routes.map((route) =>
          route.id === active ? null : <path key={route.id} className="bike-map__route" d={SPOTS[route.id].path} />,
        )}
        <path
          key={`${active}-${seen}`}
          ref={pathRef}
          className="bike-map__route bike-map__route--active"
          pathLength="1"
          d={SPOTS[active].path}
        />

        <g className="bike-map__hotel" transform={`translate(${HOTEL_AT[0]} ${HOTEL_AT[1]})`}>
          <circle r="21" />
          <image href={brandIcon} x="-16" y="-17" width="32" height="31" />
          <text className="bike-map__label" x="-29" y="-3" textAnchor="end">El hotel</text>
          <text className="bike-map__sub" x="-29" y="13" textAnchor="end">Valeria del Mar</text>
        </g>

        {routes.map((route) => {
          const spot = SPOTS[route.id];
          return (
            <g
              key={route.id}
              className={route.id === active ? "bike-map__spot is-active" : "bike-map__spot"}
              onClick={() => onSelect(route.id)}
            >
              <g transform={`translate(${spot.at[0]} ${spot.at[1]})`}>
                <circle r="16" />
                <SpotIcon id={route.id} />
              </g>
              <text className="bike-map__label" x={spot.label.x} y={spot.label.y} textAnchor={spot.label.anchor}>
                {route.place}
              </text>
              <text className="bike-map__km" x={spot.label.x} y={spot.label.y + 17} textAnchor={spot.label.anchor}>
                {route.km}
              </text>
            </g>
          );
        })}

        <g ref={riderRef} className="bike-map__rider">
          <circle r="12.5" />
          <g transform="translate(-9 -9.5) scale(0.75)">
            <BikeShapes />
          </g>
        </g>
      </svg>
      <p className="bike-map__note">Mapa esquemático, sin escala</p>
    </div>
  );
}

// Recorridos desde el hotel: pestañas + mapa.
export function BikeRoutes({ bikes }) {
  const [active, setActive] = useState(bikes.routes[0].id);
  const tabsRef = useRef(null);
  const route = bikes.routes.find((item) => item.id === active) ?? bikes.routes[0];

  const onKeyDown = (event) => {
    const ids = bikes.routes.map((item) => item.id);
    const i = ids.indexOf(active);
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = ids[(i + 1) % ids.length];
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = ids[(i - 1 + ids.length) % ids.length];
    else return;
    event.preventDefault();
    setActive(next);
    tabsRef.current?.querySelector(`[data-route="${next}"]`)?.focus();
  };

  return (
    <section className="section bike-routes" id="recorridos" aria-labelledby="recorridos-titulo">
      <div className="section-heading" data-reveal>
        <div>
          <p className="overline">Recorridos en bici desde el hotel</p>
          <h2 id="recorridos-titulo">Elegí tu paseo.</h2>
          <p>Tres circuitos para salir pedaleando: bosque, historia y lomas junto al mar.</p>
        </div>
      </div>
      <div className="bike-routes__grid" data-reveal>
        <RouteMap routes={bikes.routes} active={route.id} onSelect={setActive} />
        <div>
          <div className="bike-tabs" role="tablist" aria-label="Recorridos" ref={tabsRef} onKeyDown={onKeyDown}>
            {bikes.routes.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`bike-tab-${item.id}`}
                data-route={item.id}
                aria-selected={item.id === route.id}
                aria-controls="bike-route-panel"
                tabIndex={item.id === route.id ? 0 : -1}
                onClick={() => setActive(item.id)}
              >
                <strong>{item.tab ?? item.place}</strong>
                <span>{item.tag}</span>
              </button>
            ))}
          </div>
          <div
            key={route.id}
            className="bike-route"
            role="tabpanel"
            id="bike-route-panel"
            aria-labelledby={`bike-tab-${route.id}`}
          >
            <h3>
              {route.title[0]} <em>{route.title[1]}</em>
            </h3>
            <dl className="bike-route__stats">
              <div>
                <dt>Desde el hotel</dt>
                <dd>{route.km}</dd>
              </div>
              <div>
                <dt>De pedaleo aprox.</dt>
                <dd>{route.time}</dd>
              </div>
            </dl>
            <p>{route.text}</p>
            <p className={route.caution ? "bike-route__tip is-caution" : "bike-route__tip"}>{route.tip}</p>
          </div>
          <div className="action-row">
            <a className="button button-primary" href={bikes.whatsappHref} target="_blank" rel="noreferrer">
              Quiero mi bici
            </a>
          </div>
          <p className="bike-routes__note">
            {bikes.audience} · {bikes.includes.toLowerCase()}.
          </p>
        </div>
      </div>
    </section>
  );
}
