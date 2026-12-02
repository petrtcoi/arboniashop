import { Box, Button, MenuItem, TextField, Typography } from '@mui/material'
import React, { useContext, useMemo, useRef, useState } from 'react'

import { ShoppingCartContext } from '../../contexts/shoppingCartContext'
import formatPrice from '../../utils/formatPrice'
import { reachGoal } from '../../utils/metrika'
import {
	DEFAULT_AREA,
	DEFAULT_CEILING,
	DEFAULT_DELTA_T,
	DEFAULT_PLACEMENT,
	DEFAULT_ROOM,
	DELTA_T_OPTIONS,
	DeltaT,
	NOT_ENOUGH_TEXT,
	PLACEMENT_OPTIONS,
	Placement,
	PodborData,
	PodborOffer,
	ROOM_OPTIONS,
	RoomType,
	buildOffers,
	getRequiredPower,
	parsePositive,
} from '../../utils/podbor'
import { getSectionColorLabel, getSectionConnectionLabel } from '../../utils/sectionPages'
import { pluralSections } from '../../utils/getPriceFrom'

const textSmall = { fontSize: '14px', lineHeight: '20px', color: '#333333' }
const fieldSx = {
	'& .MuiInputBase-input': { fontSize: '14px' },
	'& .MuiInputLabel-root': { fontSize: '14px' },
}

type OfferCardProps = {
	offer: PodborOffer
	data: PodborData
	deltaT: DeltaT
	quantityInCart: number
	onVariantChange: (series: string, variantId: string) => void
	onAdd: (offer: PodborOffer) => void
}

const OfferCard: React.FC<OfferCardProps> = ({ offer, data, deltaT, quantityInCart, onVariantChange, onAdd }) => {
	const { model, color, connection } = offer
	const variants = offer.variantIds
		.map(id => data.models.find(item => item.id === id))
		.filter((item): item is NonNullable<typeof item> => Boolean(item))
	const sectionsHref = `/models/${model.id}/${offer.sections}`

	return (
		<Box
			component='div'
			sx={{
				display: 'grid',
				gridTemplateColumns: { xs: '1fr', md: '110px 1fr 220px' },
				gap: { xs: '12px', md: '20px' },
				padding: '16px',
				border: '1px solid #e5e5e5',
				borderRadius: '12px',
				backgroundColor: '#ffffff',
			}}
		>
			<Box sx={{ textAlign: 'center' }}>
				<img
					src={`/images/models/${model.imagePrimary}`}
					alt={`Радиатор Arbonia ${model.nameShort}`}
					width={96}
					height={96}
					loading='lazy'
					style={{ width: '96px', height: '96px', objectFit: 'contain' }}
				/>
			</Box>
			<Box>
				<Typography
					component='h3'
					sx={{ fontSize: '18px', fontWeight: 600, color: '#333333' }}
				>
					Arbonia {model.nameShort}, высота {model.height} мм
				</Typography>
				<Typography
					component='div'
					sx={{ ...textSmall, marginTop: '6px' }}
				>
					{offer.sections} {pluralSections(offer.sections)}, мощность {formatPrice(offer.power)} Вт при ΔT {deltaT} °C, длина{' '}
					{formatPrice(offer.length)} мм, глубина {model.width} мм
				</Typography>
				{offer.enough ? (
					<Typography
						component='div'
						sx={{ ...textSmall, marginTop: '4px', color: '#2e7d32' }}
					>
						в наличии
					</Typography>
				) : (
					<Typography
						component='div'
						sx={{ ...textSmall, marginTop: '4px', color: '#b3261e' }}
					>
						В наличии максимум {offer.sections} {pluralSections(offer.sections)}. {NOT_ENOUGH_TEXT}
					</Typography>
				)}
				{variants.length > 1 && (
					<TextField
						select
						label='Цвет и подключение'
						size='small'
						value={model.id}
						onChange={event => onVariantChange(offer.series, event.target.value)}
						sx={{ ...fieldSx, marginTop: '12px', minWidth: { xs: '100%', sm: '320px' } }}
					>
						{variants.map(item => {
							const itemColor = data.colors.find(entry => entry.id === item.color)
							const itemConnection = data.connections.find(entry => entry.id === item.connection)
							return (
								<MenuItem
									key={item.id}
									value={item.id}
								>
									{itemColor ? getSectionColorLabel(itemColor) : item.color},{' '}
									{itemConnection ? getSectionConnectionLabel(itemConnection) : item.connection}
								</MenuItem>
							)
						})}
					</TextField>
				)}
				{variants.length <= 1 && (
					<Typography
						component='div'
						sx={{ ...textSmall, marginTop: '4px' }}
					>
						{getSectionColorLabel(color)}, {getSectionConnectionLabel(connection)}
					</Typography>
				)}
			</Box>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: { xs: 'stretch', md: 'flex-end' } }}>
				<Typography
					component='div'
					sx={{ fontSize: '22px', fontWeight: 600, color: '#333333' }}
				>
					{formatPrice(offer.price)} ₽
				</Typography>
				<Button
					variant='contained'
					color='success'
					onClick={() => onAdd(offer)}
					sx={{ textTransform: 'none', minWidth: '160px' }}
				>
					В корзину
				</Button>
				{quantityInCart > 0 && (
					<Typography
						component='div'
						sx={{ ...textSmall, fontSize: '13px' }}
					>
						В корзине: {quantityInCart} шт. <a href='/order/cart'>Открыть корзину</a>
					</Typography>
				)}
				<a
					href={sectionsHref}
					style={{ fontSize: '14px', color: '#1976D2' }}
				>
					Подробнее
				</a>
			</Box>
		</Box>
	)
}

type Props = { data: PodborData }

const PodborCalculator: React.FC<Props> = ({ data }) => {
	const { state, dispatch } = useContext(ShoppingCartContext)

	// Цель calc_used: один раз за просмотр страницы, при первом изменении данных
	const calcUsedSent = useRef<boolean>(false)
	const markCalcUsed = () => {
		if (calcUsedSent.current) return
		calcUsedSent.current = true
		reachGoal('calc_used')
	}

	const [areaInput, setAreaInput] = useState<string>(String(DEFAULT_AREA))
	const [ceilingInput, setCeilingInput] = useState<string>(String(DEFAULT_CEILING))
	const [room, setRoom] = useState<RoomType>(DEFAULT_ROOM)
	const [deltaT, setDeltaT] = useState<DeltaT>(DEFAULT_DELTA_T)
	const [placement, setPlacement] = useState<Placement>(DEFAULT_PLACEMENT)
	const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})

	const area = parsePositive(areaInput, DEFAULT_AREA)
	const ceiling = parsePositive(ceilingInput, DEFAULT_CEILING)
	const requiredPower = getRequiredPower(area, ceiling, room)

	const offers = useMemo(
		() => buildOffers(data, placement, selectedVariants, deltaT, requiredPower),
		[data, placement, selectedVariants, deltaT, requiredPower],
	)

	const getQuantityInCart = (offer: PodborOffer) =>
		state.items.find(
			item =>
				item.modelId === offer.model.id &&
				item.colorId === offer.color.id &&
				item.connectionId === offer.connection.id &&
				item.sectionQnty === offer.sections,
		)?.qnty ?? 0

	const addToCart = (offer: PodborOffer) =>
		dispatch({
			type: 'ADD_ITEM',
			value: {
				modelId: offer.model.id,
				colorId: offer.color.id,
				connectionId: offer.connection.id,
				sectionQnty: offer.sections,
				qnty: 1,
			},
		})

	return (
		<Box>
			<Box
				sx={{
					display: 'grid',
					gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
					gap: '12px',
					padding: '16px',
					border: '1px solid #e5e5e5',
					borderRadius: '12px',
				}}
			>
				<TextField
					label='Площадь, м²'
					type='number'
					size='small'
					value={areaInput}
					onChange={event => {
						markCalcUsed()
						setAreaInput(event.target.value)
					}}
					slotProps={{ htmlInput: { min: 1, step: 0.5 } }}
					sx={fieldSx}
				/>
				<TextField
					label='Высота потолка, м'
					type='number'
					size='small'
					value={ceilingInput}
					onChange={event => {
						markCalcUsed()
						setCeilingInput(event.target.value)
					}}
					slotProps={{ htmlInput: { min: 2, step: 0.1 } }}
					sx={fieldSx}
				/>
				<TextField
					select
					label='Тип комнаты'
					size='small'
					value={room}
					onChange={event => {
						markCalcUsed()
						setRoom(event.target.value as RoomType)
					}}
					sx={fieldSx}
				>
					{ROOM_OPTIONS.map(item => (
						<MenuItem
							key={item.value}
							value={item.value}
						>
							{item.label}
						</MenuItem>
					))}
				</TextField>
				<TextField
					select
					label='Температурный режим'
					size='small'
					value={deltaT}
					onChange={event => {
						markCalcUsed()
						setDeltaT(Number(event.target.value) as DeltaT)
					}}
					sx={fieldSx}
				>
					{DELTA_T_OPTIONS.map(item => (
						<MenuItem
							key={item.value}
							value={item.value}
						>
							{item.label}
						</MenuItem>
					))}
				</TextField>
				<TextField
					select
					label='Место установки'
					size='small'
					value={placement}
					onChange={event => {
						markCalcUsed()
						setPlacement(event.target.value as Placement)
					}}
					sx={fieldSx}
				>
					{PLACEMENT_OPTIONS.map(item => (
						<MenuItem
							key={item.value}
							value={item.value}
						>
							{item.label}
						</MenuItem>
					))}
				</TextField>
			</Box>

			<Typography
				component='div'
				sx={{ ...textSmall, marginTop: '16px' }}
			>
				Нужная мощность: <b>{formatPrice(requiredPower)} Вт</b>
			</Typography>

			<Box sx={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
				{offers.map(offer => (
					<OfferCard
						key={offer.series}
						offer={offer}
						data={data}
						deltaT={deltaT}
						quantityInCart={getQuantityInCart(offer)}
						onVariantChange={(series, variantId) => {
							markCalcUsed()
							setSelectedVariants(prev => ({ ...prev, [series]: variantId }))
						}}
						onAdd={addToCart}
					/>
				))}
			</Box>
		</Box>
	)
}

export default PodborCalculator
