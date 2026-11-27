// Devuelve una función que indica si el elemento está en pantalla (para pausar autoplays)
export const observeVisibility = (element: Element): (() => boolean) => {
	let isVisible = false;
	new IntersectionObserver(([entry]) => (isVisible = entry.isIntersecting)).observe(element);
	return () => isVisible;
};
