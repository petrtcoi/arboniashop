// Цели Яндекс Метрики. Счётчик 89126477 (см. components/layout/headerScripts.tsx).

export const METRIKA_COUNTER_ID = 89126477

type YmFunction = (counterId: number, method: string, ...params: unknown[]) => void

/** Отправляет достижение цели. Безопасно на сервере и пока счётчик ещё не загрузился. */
export function reachGoal(id: string): void {
	if (typeof window === 'undefined') return
	const ym = (window as unknown as { ym?: unknown }).ym
	if (typeof ym !== 'function') return
	try {
		;(ym as YmFunction)(METRIKA_COUNTER_ID, 'reachGoal', id)
	} catch (error) {
		// Метрика не должна ломать страницу
	}
}

/** Идентификатор цели для ссылки по её href или null, если ссылка не контактная. */
export function getLinkGoalId(href: string): string | null {
	const value = href.trim().toLowerCase()
	if (value.startsWith('tel:')) return 'phone_click'
	if (value.startsWith('mailto:')) return 'email_click'
	if (value.startsWith('whatsapp:')) return 'whatsapp_click'
	if (!/^(https?:)?\/\//.test(value)) return null
	try {
		const host = new URL(value.startsWith('//') ? `https:${value}` : value).hostname.replace(/^www\./, '')
		if (host === 'wa.me' || host === 'api.whatsapp.com') return 'whatsapp_click'
		if (host === 't.me') return 'telegram_click'
	} catch (error) {
		return null
	}
	return null
}

/** Один делегированный обработчик кликов по контактным ссылкам. Возвращает функцию отписки. */
export function initLinkGoalTracking(): () => void {
	if (typeof document === 'undefined') return () => {}
	const onClick = (event: MouseEvent) => {
		const target = event.target
		if (!(target instanceof Element)) return
		const link = target.closest('a[href]')
		if (!link) return
		const href = link.getAttribute('href')
		if (!href) return
		const goal = getLinkGoalId(href)
		if (goal) reachGoal(goal)
	}
	document.addEventListener('click', onClick)
	return () => document.removeEventListener('click', onClick)
}
