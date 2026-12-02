import ym from 'react-yandex-metrika'

const trackEvent = (event: string) => {
	ym('reachGoal', event)
}

const trackPage = (path: string) => {
	ym('hit', path)
}

export default trackEvent
export { trackPage }
