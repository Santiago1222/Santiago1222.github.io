import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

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
	const [es, setEs] = useState(localStorage.lang === "es");
	const [light, setLight] = useState(localStorage.theme === "light");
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
			<header>
				<a className="brand" href="#main">
					<img src="./icon.svg" width="32" height="32" alt="" /> CSGM
				</a>
				<nav>
					<a href="#work">{t("Projects", "Proyectos")}</a>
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
							{t("Explore selected work", "Explorar proyectos")} ↓
						</a>
					</div>
					<div className="architecture">
						<img
							src="./architecture.svg"
							alt={t(
								"Exploded view of application, services and data layers",
								"Vista por capas de aplicación, servicios y datos",
							)}
						/>
						<code>React / FastAPI / Fabric</code>
					</div>
				</section>
				<section id="work">
					<small>
						{t("ENGINEERING IN PRACTICE", "INGENIERÍA EN LA PRÁCTICA")}
					</small>
					<h2>{t("Selected work", "Proyectos destacados")}</h2>
					<div className="case-grid">
						{cases.map(([en, sp, desc, tr, flow], i) => (
							<article key={en}>
								<small>
									{
										[
											"Dynamics 365 F&O",
											"Azure AI",
											"Cognex DataMan",
											"Microsoft Fabric",
											"T-SQL",
											"Power Platform",
										][i]
									}
								</small>
								<h3>{t(en, sp)}</h3>
								<div>
									<p>{t(desc, tr)}</p>
									<code>{flow}</code>
									{i === 0 && <Schedule es={es} />}
								</div>
							</article>
						))}
					</div>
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
