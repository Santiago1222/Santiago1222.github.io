import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import "./edition.css";
import "./journey.css";

const cases = [
	[
		"Industrial planning",
		"Planificación industrial",
		"Manufacturing dates depend on shifts, machine capacity and material availability. A shared Gantt view brings production orders and projected shortages into the same planning decision.",
		"Las fechas dependen de turnos, capacidad y materiales. Una vista Gantt reúne las órdenes y la disponibilidad prevista para decidir qué fabricar primero.",
		"Dynamics 365 → FastAPI → React",
	],
	[
		"Document intelligence",
		"Inteligencia documental",
		"Multi-page tables break across page boundaries. I normalize extracted fields into JSON and validate them before ERP integration so exceptions can be reviewed.",
		"Las tablas pueden quedar divididas entre páginas. Normalizo los campos extraídos en JSON y los valido antes de la integración con el ERP para poder revisar excepciones.",
		"Azure AI → JSON → Power Automate",
	],
	[
		"Production traceability",
		"Trazabilidad industrial",
		"A reader captures a code, while the production order lives in the ERP. Python processes TCP/IP events from Cognex readers to associate boxes and pallets with lots and orders.",
		"El lector captura un código y el ERP conserva la orden. Python procesa eventos TCP/IP de lectores Cognex para asociar cajas y palés con lotes y órdenes.",
		"Cognex DataMan → Python → ERP",
	],
	[
		"Enterprise data assistants",
		"Asistentes de datos",
		"I develop and explore assistants that translate business questions into authenticated tool calls over permitted Fabric and SQL data. Multi-agent orchestration is a current research interest.",
		"Desarrollo y exploro asistentes que traducen preguntas de negocio en llamadas autenticadas a herramientas sobre datos autorizados de Fabric y SQL. Investigo la orquestación multiagente.",
		"Microsoft Entra ID → Tools → Fabric / SQL",
	],
	[
		"Material availability",
		"Disponibilidad de materiales",
		"Inventory totals hide the order of consumption. I analyze movements and production consumption in SQL and Fabric to trace FIFO allocation and inspect component availability.",
		"Los totales de inventario ocultan la secuencia de consumo. Analizo movimientos y consumos de producción en SQL y Fabric para seguir la asignación FIFO y consultar componentes disponibles.",
		"ERP → Fabric → T-SQL",
	],
	[
		"Process automation",
		"Automatización de procesos",
		"Lot records and logistics documents cross system boundaries. I help design flows connecting ERP records, Dataverse and REST APIs so information follows production and logistics events.",
		"Los registros de lotes y documentos logísticos pasan por varios sistemas. Participo en el diseño de flujos entre ERP, Dataverse y APIs REST para que la información acompañe a cada evento.",
		"Dynamics 365 → Dataverse → Power Automate",
	],
];
const stages: [string, string, string, string, number][] = [
	[
		"Understand the process",
		"Entender el proceso",
		"We walk through the task together. Which decision is hard to make, and what information is missing when you need it?",
		"Recorremos juntos la tarea. ¿Qué decisión cuesta tomar y qué información falta justo en ese momento?",
		4,
	],
	[
		"Map the experience",
		"Dibujar la experiencia",
		"We put the workflow on paper: who starts it, what appears on screen and where someone needs to step in.",
		"Dibujamos el recorrido: quién inicia la tarea, qué aparece en pantalla y en qué punto necesita intervenir una persona.",
		5,
	],
	[
		"Design the architecture",
		"Diseñar la arquitectura",
		"I map the data sources, define the service boundaries and identify which operations each user can perform.",
		"Trazo el origen de los datos, delimito los servicios y defino qué operaciones puede realizar cada usuario.",
		3,
	],
	[
		"Build and connect",
		"Construir e integrar",
		"I connect the interface to the systems behind it. We review a working sequence together and adjust it against the real process.",
		"Conecto la interfaz con los sistemas que la alimentan. Revisamos una secuencia funcional y la ajustamos al proceso real.",
		2,
	],
	[
		"Test the exceptions",
		"Probar las excepciones",
		"We try the awkward inputs as well as the expected ones. What happens when a table continues on the next page or a required field is missing?",
		"Probamos también los casos difíciles. ¿Qué pasa cuando una tabla continúa en otra página o falta un campo obligatorio?",
		1,
	],
	[
		"Deploy and hand over",
		"Desplegar y acompañar",
		"I bring the application into its operating environment and review the complete workflow with its users, from signing in to making a planning decision.",
		"Llevo la aplicación a su entorno de uso y repaso el flujo completo con quienes van a utilizarla, desde iniciar sesión hasta tomar una decisión de planificación.",
		0,
	],
];
const stageMarks = [
	"M9 29Q15 7 28 20T55 11 M9 33H55",
	"M6 9h20v18H6z M33 16h24v18H33z",
	"M4 13l28-10 28 10-28 10z M4 21l28 10 28-10 M4 28l28 10 28-10",
	"M19 9 7 20l12 11 M45 9l12 11-12 11 M36 5l-8 30",
	"M8 11h20 M8 21h15 M8 31h21 M33 21l8 8 15-19",
	"M7 32h49 M13 26l12-12 9 6L53 5 M42 5h11v11",
];
function Schedule({ es }: { es: boolean }) {
	const [hours, setHours] = useState(8);
	const jobs = [3, 4, 2];
	return (
		<figure>
			<figcaption>
				{es ? "SECUENCIA DE FABRICACIÓN" : "PRODUCTION SEQUENCE"}{" "}
				<span>SIM</span>
			</figcaption>
			<div className="chart">
				{jobs.map((duration, i) => {
					const start = jobs.slice(0, i).reduce((a, b) => a + b, 0);
					return (
						<div className="row" key={duration}>
							<small>OP–0{i + 1}</small>
							<div className="track">
								<b
									style={{
										marginLeft: `${(start / 12) * 100}%`,
										width: `${(duration / 12) * 100}%`,
									}}
								>
									{duration} h
								</b>
								<i style={{ left: `${(hours / 12) * 100}%` }} />
							</div>
						</div>
					);
				})}
			</div>
			<label>
				{es ? "Duración del turno" : "Shift length"}{" "}
				<select
					value={hours}
					onChange={(e) => setHours(Number(e.target.value))}
				>
					<option value={8}>8 h</option>
					<option value={10}>10 h</option>
				</select>
			</label>
			<p aria-live="polite">
				{Math.max(0, 9 - hours)} h{" "}
				{es
					? "fuera del turno · datos ficticios"
					: "beyond shift · synthetic data"}
			</p>
		</figure>
	);
}
function App() {
	const journey = useRef<HTMLOListElement>(null);
	const [currentStage, setCurrentStage] = useState(-1);
	useEffect(() => {
		const list = journey.current;
		if (!list) return;
		const cards = Array.from(list.children);
		let frame = 0;
		function update() {
			frame = 0;
			if (!list) return;
			const bounds = list.getBoundingClientRect();
			const cursor = window.innerHeight / 2;
			const progress = Math.max(
				0,
				Math.min(1, (cursor - bounds.top) / bounds.height),
			);
			let current = -1;
			for (const [index, card] of cards.entries()) {
				if (card.getBoundingClientRect().top + 50 <= cursor) current = index;
			}
			list.style.setProperty("--progress", String(progress));
			setCurrentStage(current);
		}
		function schedule() {
			if (!frame) frame = requestAnimationFrame(update);
		}
		const observer = new ResizeObserver(schedule);
		for (const element of [list, ...cards, document.body])
			observer.observe(element);
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		update();
		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
			cancelAnimationFrame(frame);
		};
	}, []);
	const header = useRef<HTMLElement>(null);
	useEffect(() => {
		const node = header.current;
		if (!node) return;
		const update = () =>
			document.documentElement.style.setProperty(
				"--header-height",
				`${node.offsetHeight}px`,
			);
		update();
		const observer = new ResizeObserver(update);
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	const [es, setEs] = useState(localStorage.lang === "es");
	const [light, setLight] = useState(localStorage.theme !== "dark");
	const t = (en: string, sp: string) => (es ? sp : en);
	useEffect(() => {
		document.documentElement.lang = es ? "es" : "en";
		localStorage.lang = document.documentElement.lang;
		document.documentElement.dataset.theme = light ? "light" : "dark";
		localStorage.theme = light ? "light" : "dark";
	}, [es, light]);
	return (
		<>
			<a className="skip" href="#main">
				{t("Skip to content", "Saltar al contenido")}
			</a>
			<header ref={header}>
				<a className="brand" href="#main">
					<img src="./icon.svg" width="32" height="32" alt="" /> CSGM
				</a>
				<nav>
					<a href="#work">{t("Process", "Proceso")}</a>
					<a href="#about">{t("About", "Perfil")}</a>
					<button type="button" onClick={() => setEs(!es)}>
						{es ? "English" : "Español"}
					</button>
					<button type="button" onClick={() => setLight(!light)}>
						{light ? t("Dark", "Oscuro") : t("Light", "Claro")}
					</button>
				</nav>
			</header>
			<main id="main">
				<section className="hero">
					<div>
						<small>BARCELONA · PROCESS IT</small>
						<h1>
							Carlos Santiago
							<br />
							<em>González Muñoz</em>
						</h1>
						<h2>
							{t(
								"Software for industrial operations",
								"Software para operaciones industriales",
							)}
						</h2>
						<p>
							{t(
								"I connect production planning, ERP data and applied AI to help teams decide what happens next on the factory floor.",
								"Conecto planificación, datos del ERP e IA aplicada para que los equipos puedan decidir el siguiente paso en planta.",
							)}
						</p>
						<a className="cta" href="#work">
							{t("Explore the process", "Ver el recorrido")} ↓
						</a>
					</div>
					<div className="architecture">
						<img
							src="./surface.svg"
							alt={t(
								"Folded ribbon drawn from fine violet contours",
								"Cinta plegada dibujada con líneas violetas",
							)}
						/>
					</div>
				</section>
				<section id="work">
					<small>
						{t("THE DEVELOPMENT PROCESS", "EL PROCESO DE DESARROLLO")}
					</small>
					<h2>
						{t("From first question", "De la primera pregunta")}
						<br />
						<em>{t("to launch.", "al despliegue.")}</em>
					</h2>
					<p className="journey-intro">
						{t(
							"Whether the interface lives on a desktop or a phone, I start with the people who will use it. Here’s how I work with you through each decision, illustrated by my industrial projects.",
							"Tanto si la aplicación se usa en un ordenador como en un móvil, empiezo por quienes van a utilizarla. Así te acompaño en cada decisión, con ejemplos de mis proyectos industriales.",
						)}
					</p>
					<ol className="journey" ref={journey}>
						{stages.map(([en, sp, copy, tr, caseIndex], i) => {
							const project = cases[caseIndex];
							return (
								<li
									key={en}
									aria-current={currentStage === i ? "step" : undefined}
									data-reached={i <= currentStage}
								>
									<div className="stage-shell">
										<div className="stage-label">
											<small>{String(i + 1).padStart(2, "0")} / 06</small>
											<svg aria-hidden="true" viewBox="0 0 64 40">
												<path d={stageMarks[i]} />
											</svg>
										</div>
										<h3>{t(en, sp)}</h3>
										<p>{t(copy, tr)}</p>
										<details>
											<summary>{t(project[0], project[1])}</summary>
											<p>{t(project[2], project[3])}</p>
											<code>{project[4]}</code>
											{caseIndex === 0 && <Schedule es={es} />}
										</details>
									</div>
								</li>
							);
						})}
					</ol>
				</section>
				<section id="about">
					<small>{t("BACKGROUND", "TRAYECTORIA")}</small>
					<h2>
						{t("From requirement to deployment", "Del requisito al despliegue")}
					</h2>
					<p>
						{t(
							"I trained in Multiplatform Application Development and work in industrial Process IT in Barcelona. I clarify requirements with the people who run the process, design the architecture, coordinate development and support junior colleagues. Functional testing with users informs deployment.",
							"Me formé en Desarrollo de Aplicaciones Multiplataforma y trabajo en IT de Procesos en el sector industrial en Barcelona. Aclaro requisitos con quienes operan el proceso, diseño la arquitectura, coordino desarrollos y apoyo a perfiles junior. Las pruebas funcionales con usuarios orientan el despliegue.",
						)}
					</p>
					<h3>
						{t("Technology by specialty", "Tecnologías por especialidad")}
					</h3>
					<dl>
						{[
							["Frontend", "React · TypeScript · Vite · Tailwind CSS"],
							["Backend", "Python · FastAPI · REST · SQL"],
							["Cloud", "Azure Container Apps · Container Registry · Entra ID"],
							[
								t("Data", "Datos"),
								"Fabric · Lakehouse · Warehouse · Dataverse",
							],
							["ERP", "Dynamics 365 F&O · Power Automate"],
							[
								t("Applied AI", "IA aplicada"),
								"Document Intelligence · Content Understanding · Tool calling",
							],
						].map(([a, b]) => (
							<div key={a}>
								<dt>{a}</dt>
								<dd>{b}</dd>
							</div>
						))}
					</dl>
				</section>
				<footer>
					<h3>{t("Contact", "Contacto")}</h3>Carlos Santiago González Muñoz ·
					Barcelona
					<p>
						<a href="https://github.com/Santiago1222">GitHub ↗</a>
					</p>
				</footer>
			</main>
		</>
	);
}
const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
