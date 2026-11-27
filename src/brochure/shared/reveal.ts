const REVEAL_SELECTOR = '.rv, .it, .draw, .clip';
// Un grupo se observa como un todo y revela a sus hijos (p. ej. carruseles con scroll horizontal)
const GROUP_SELECTOR = '[data-reveal-group]';

const setRevealed = (target: Element, revealed: boolean) => {
	const children = target.matches(GROUP_SELECTOR) ? [...target.querySelectorAll(REVEAL_SELECTOR)] : [];
	[target, ...children].forEach((element) => element.classList.toggle('in', revealed));
};

// Entra con margen para que se vea la animación; sale solo cuando ya no queda nada visible
const enterObserver = new IntersectionObserver(
	(entries) => entries.forEach((entry) => entry.isIntersecting && setRevealed(entry.target, true)),
	{ threshold: 0.05, rootMargin: '0px 0px -8% 0px' },
);

const exitObserver = new IntersectionObserver((entries) =>
	entries.forEach((entry) => !entry.isIntersecting && setRevealed(entry.target, false)),
);

const isInsideGroup = (element: Element) => element.parentElement?.closest(GROUP_SELECTOR) !== null;

const targets = [
	...document.querySelectorAll(GROUP_SELECTOR),
	...[...document.querySelectorAll(REVEAL_SELECTOR)].filter((element) => !isInsideGroup(element)),
];

targets.forEach((element) => {
	enterObserver.observe(element);
	exitObserver.observe(element);
});
