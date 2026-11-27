export type ServiceIconName = 'nursing' | 'doctor' | 'therapy' | 'nutrition' | 'cognitive' | 'rooms';

export interface SiteConfig {
	brand: { kicker: string; name: string; description: string };
	portalUrl: string;
	contact: {
		whatsapp: string;
		phoneDisplay: string;
		email: string;
		address: string;
		hoursInfo: string;
		hoursResidence: string;
		mapEmbedUrl: string;
		mapDirectionsUrl: string;
		note: string;
	};
	nav: { label: string; sectionId: string }[];
	hero: { eyebrow: string; title: string; subtitle: string; primaryCta: string; secondaryCta: string };
	stats: { items: { value: number | string; label: string }[]; note: string };
	about: { eyebrow: string; title: string; body: string; quote: string; quoteAuthor: string; checklist: string[] };
	services: { eyebrow: string; title: string; items: { icon: ServiceIconName; title: string; text: string }[] };
	dailyLife: { eyebrow: string; title: string; subtitle: string; items: { time: string; title: string; text: string }[] };
	portal: { eyebrow: string; title: string; text: string; benefits: string[]; cta: string };
	testimonials: { eyebrow: string; title: string; note: string; items: { quote: string; author: string; relation: string }[] };
	faq: { title: string; intro: string; note: string; items: { question: string; answer: string }[] };
	finalCta: { title: string; text: string; cta: string };
	contactSection: {
		title: string;
		addressLabel: string;
		phoneLabel: string;
		emailLabel: string;
		hoursInfoLabel: string;
		hoursResidenceLabel: string;
		directionsCta: string;
		mapTitle: string;
	};
	footer: {
		navTitle: string;
		familiesTitle: string;
		legalLinks: { label: string; href: string }[];
		credit: string;
		creditBrand: string;
		creditCta: string;
	};
	// Textos de interfaz y accesibilidad
	ui: {
		pageTitle: string;
		portalLink: string;
		mainNav: string;
		mobileNav: string;
		openMenu: string;
		closeMenu: string;
		heroArt: string;
		swipeHint: string;
		previousService: string;
		nextService: string;
		previousTestimonial: string;
		nextTestimonial: string;
		goToTestimonial: string;
		whatsappLink: string;
		whatsappBubble: string;
		closeBubble: string;
	};
}

const address = 'Av. Los Próceres 1250, Santiago de Surco, Lima';
const encodedAddress = encodeURIComponent(address);

export const siteConfig: SiteConfig = {
	brand: {
		kicker: 'Centro Residencial Geriátrico',
		name: 'Señor De Los Milagros',
		description: 'Cuidado permanente para el adulto mayor en Santiago de Surco.',
	},
	portalUrl: 'https://elderly-daycare.vercel.app/',
	contact: {
		whatsapp: '51993383057',
		phoneDisplay: '+51 993 383 057',
		email: 'informes@senordelosmilagros.pe',
		address,
		hoursInfo: 'lunes a domingo, 8:00 a. m. a 7:00 p. m.',
		hoursResidence: 'atención las 24 horas',
		mapEmbedUrl: `https://www.google.com/maps?q=${encodedAddress}&output=embed`,
		mapDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`,
		note: 'Datos de contacto de ejemplo.',
	},
	nav: [
		{ label: 'Inicio', sectionId: 'inicio' },
		{ label: 'Nosotros', sectionId: 'nosotros' },
		{ label: 'Servicios', sectionId: 'servicios' },
		{ label: 'Vida diaria', sectionId: 'vida' },
		{ label: 'Contacto', sectionId: 'contacto' },
	],
	hero: {
		eyebrow: 'Residencia para el adulto mayor · Surco',
		title: 'Un hogar donde cada día se vive con cuidado y fe',
		subtitle: 'Enfermería las 24 horas, habitaciones cómodas y un equipo que acompaña a tu familiar como en casa.',
		primaryCta: 'Agendar una visita',
		secondaryCta: 'Conocer la residencia',
	},
	stats: {
		items: [
			{ value: 18, label: 'años cuidando adultos mayores' },
			{ value: 40, label: 'residentes en casa' },
			{ value: '24/7', label: 'enfermería en turnos' },
			{ value: 5, label: 'comidas al día' },
		],
		note: 'Cifras de ejemplo para la demo.',
	},
	about: {
		eyebrow: 'Nosotros',
		title: 'Más que una residencia, una familia',
		body: 'Desde 2008 acompañamos a adultos mayores que necesitan cuidado permanente. Enfermeras, técnicas y cuidadoras trabajan por turnos para que nunca estén solos, en una casa amplia con jardín, capilla y áreas comunes pensadas para su seguridad.',
		quote: 'Cuidamos a cada residente como cuidaríamos a nuestros propios padres.',
		quoteAuthor: 'Lema del equipo',
		checklist: ['Enfermería las 24 horas', 'Médico geriatra con visita semanal', 'Capilla, misa dominical y rosario diario'],
	},
	services: {
		eyebrow: 'Servicios',
		title: 'Todo el cuidado que necesita, bajo un mismo techo',
		items: [
			{ icon: 'nursing', title: 'Enfermería 24 horas', text: 'Control de signos vitales, medicación a la hora exacta y curaciones.' },
			{ icon: 'doctor', title: 'Médico geriatra', text: 'Evaluación al ingreso y visitas semanales a cada residente.' },
			{ icon: 'therapy', title: 'Terapia física', text: 'Ejercicios diarios para mantener la movilidad y prevenir caídas.' },
			{ icon: 'nutrition', title: 'Nutrición', text: 'Cinco comidas al día, con las dietas que indica su médico.' },
			{ icon: 'cognitive', title: 'Estimulación cognitiva', text: 'Talleres de memoria, música, lectura y manualidades.' },
			{ icon: 'rooms', title: 'Habitaciones cómodas', text: 'Individuales y dobles, con baño adaptado y timbre de llamada.' },
		],
	},
	dailyLife: {
		eyebrow: 'Vida diaria',
		title: 'Un día en la residencia',
		subtitle: 'Rutinas tranquilas, horarios claros y vigilancia también de noche.',
		items: [
			{ time: '7:00 a. m.', title: 'Despertar e higiene', text: 'Aseo personal con ayuda de las cuidadoras.' },
			{ time: '8:00 a. m.', title: 'Desayuno y medicación', text: 'Control de presión y medicinas de la mañana.' },
			{ time: '10:00 a. m.', title: 'Terapia física', text: 'Ejercicios suaves en grupo o individuales.' },
			{ time: '11:30 a. m.', title: 'Taller del día', text: 'Memoria, música, manualidades o lectura.' },
			{ time: '1:00 p. m.', title: 'Almuerzo', text: 'Menú balanceado según la dieta de cada uno.' },
			{ time: '2:00 p. m.', title: 'Descanso', text: 'Siesta en su habitación o lectura en el jardín.' },
			{ time: '4:00 p. m.', title: 'Visitas y lonche', text: 'Horario de visitas familiares.' },
			{ time: '6:00 p. m.', title: 'Rosario', text: 'En la capilla, para quien desee participar.' },
			{ time: '7:00 p. m.', title: 'Cena', text: 'Cena ligera y medicación de la noche.' },
			{ time: '9:00 p. m.', title: 'Descanso nocturno', text: 'Rondas de enfermería durante toda la noche.' },
		],
	},
	portal: {
		eyebrow: 'Portal de familias',
		title: 'Tu familiar, cerca aunque no estés',
		text: 'Con ElderlyDayCare ves desde tu celular cómo está y qué hizo cada día.',
		// Mismo orden que las pantallas de PhoneMockup
		benefits: [
			'Resumen del día: comidas, siesta y ánimo',
			'Feed con los momentos y logros del día',
			'Me encanta y comentarios en cada publicación',
			'Perfil con sus datos, alergias y cuidados',
		],
		cta: 'Ingresar al portal',
	},
	testimonials: {
		eyebrow: 'Testimonios',
		title: 'Lo que dicen las familias',
		note: 'Testimonios de ejemplo para la demo.',
		items: [
			{ quote: 'Mi mamá está acompañada día y noche. Saber cómo amaneció nos da mucha tranquilidad.', author: 'Carmen R.', relation: 'Hija de residente' },
			{ quote: 'El equipo trata a mi papá con paciencia y cariño. Volvió a participar en los talleres.', author: 'Jorge M.', relation: 'Hijo de residente' },
			{ quote: 'Las visitas se coordinan fácil y siempre nos avisan de cualquier cambio en su salud.', author: 'Lucía P.', relation: 'Nieta de residente' },
		],
	},
	faq: {
		title: 'Preguntas frecuentes',
		intro: 'Lo que más nos preguntan las familias antes de la primera visita.',
		note: 'Precios y horarios de ejemplo.',
		items: [
			{ question: '¿Cuál es el horario de visitas?', answer: 'Todos los días de 10:00 a. m. a 12:00 p. m. y de 4:00 a 6:30 p. m. Puedes reservar tu visita desde el portal de familias.' },
			{ question: '¿Cuánto cuesta la residencia?', answer: 'Desde S/ 3,200 al mes en habitación doble. El precio final depende del nivel de dependencia y del tipo de habitación.' },
			{ question: '¿Qué se necesita para el ingreso?', answer: 'Una evaluación del geriatra, la historia clínica y una entrevista con la familia. El ingreso puede hacerse en 48 horas.' },
			{ question: '¿Puede salir de paseo con la familia?', answer: 'Sí, con aviso previo. Preparamos su medicación para el tiempo que esté fuera.' },
			{ question: '¿Qué pasa ante una emergencia?', answer: 'La enfermera de turno lo atiende de inmediato, avisamos a la familia y coordinamos el traslado a su clínica o seguro.' },
			{ question: '¿Qué debe traer al ingresar?', answer: 'Ropa marcada con su nombre, artículos de aseo personal y sus medicinas con la receta vigente.' },
		],
	},
	finalCta: {
		title: 'Ven a conocer la residencia',
		text: 'Agenda una visita guiada y conversa con nuestro equipo sin compromiso.',
		cta: 'Escribir por WhatsApp',
	},
	contactSection: {
		title: 'Encuéntranos',
		addressLabel: 'Dirección',
		phoneLabel: 'WhatsApp y teléfono',
		emailLabel: 'Correo',
		hoursInfoLabel: 'Informes',
		hoursResidenceLabel: 'Residencia',
		directionsCta: 'Cómo llegar',
		mapTitle: 'Mapa de ubicación de la residencia',
	},
	footer: {
		navTitle: 'Navegación',
		familiesTitle: 'Familias',
		legalLinks: [
			{ label: 'Política de privacidad', href: '#inicio' },
			{ label: 'Libro de reclamaciones', href: '#inicio' },
		],
		credit: 'Sitio y sistema por',
		creditBrand: 'ElderlyDayCare',
		creditCta: 'Conoce el sistema',
	},
	ui: {
		pageTitle: 'Residencia Señor De Los Milagros',
		portalLink: 'Portal de familias',
		mainNav: 'Principal',
		mobileNav: 'Menú móvil',
		openMenu: 'Abrir menú',
		closeMenu: 'Cerrar menú',
		heroArt: 'Ilustración de la fachada de la residencia con su jardín',
		swipeHint: 'Desliza para ver más →',
		previousService: 'Servicio anterior',
		nextService: 'Servicio siguiente',
		previousTestimonial: 'Testimonio anterior',
		nextTestimonial: 'Testimonio siguiente',
		goToTestimonial: 'Ver testimonio',
		whatsappLink: 'Escribir por WhatsApp',
		whatsappBubble: '¿Tienes dudas? Escríbenos',
		closeBubble: 'Cerrar mensaje',
	},
};
