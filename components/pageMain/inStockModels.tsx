import { Box, Divider, Grid, Link } from '@mui/material'
import Typography from '@mui/material/Typography'
import * as styles from '../../styles/styles'

export function InStockModels() {
	return (
        <Box sx={{
            marginTop: '70px'
        }}>
            <Typography
				variant='h5'
				component='h2'
				id='in_stock_section'
				sx={{
                    textAlign: 'left'
                }}
			>
				Купить радиаторы Arbonia из наличия
			</Typography>

            <Box
                sx={{
                    marginTop: '20px',
                    maxWidth: '700px'
                }}>
				<Typography sx={{ ...styles.standardText }}>
					У нас вы можете купить радиаторов Arbonia из наличия. В складскую программу входят как невысокие модели
					высотой 30 см, так и вертикальные батареи 180 см. Склады находятся в Москве и в Санкт-Петербурге. В другие
					регионы доставка осуществляется транспортными компаниями. Ниже представлен{' '}
					<a
						href='#all-models'
						style={{ textDecoration: 'none' }}
					>
						<Typography
							sx={{ ...styles.smallTextDotted, ...styles.standardText }}
							component={'span'}
						>
							полный каталог моделей
						</Typography>
					</a>
					, доступных для заказа.
				</Typography>
				<Typography sx={{ ...styles.standardText, marginTop: '10px' }}>
					Не знаете, сколько секций нужно?{' '}
					<a href='/podbor'>Подберите радиатор по площади комнаты</a>.
				</Typography>
			</Box>

            {/* Стандартная высота */}
            <Box sx={{
                marginTop: '40px'
            }}>
				<Grid
					container
					spacing={2}
				>
					<Grid size={12}>
						<Divider
							variant='fullWidth'
							textAlign='left'
						>
							<Typography
								component='h3'
								sx={{ ...styles.standardText, color: '#ef7d00' }}
							>
								Стандартная высота (50-60 см)
							</Typography>
						</Divider>
					</Grid>
					<Grid
                        size={{
                            xs: 12,
                            md: 6
                        }}>
						<Typography sx={{ ...styles.standardText }}>Боковое подключение</Typography>
						<Box sx={{
                            paddingLeft: '10px'
                        }}>
							<Box id='2050-9016-69tvv'>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2050-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2050</Typography>
								</a>
							</Box>
							<Box id='2057-9016-69tvv'>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2057-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2057</Typography>
								</a>
							</Box>
							<Box id='3050-9016-69tvv'>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3050-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3050</Typography>
								</a>
							</Box>
							<Box id='3057-9016-69tvv'>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3057-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3057</Typography>
								</a>
							</Box>
						</Box>
					</Grid>
					<Grid
                        size={{
                            xs: 12,
                            md: 6
                        }}>
						<Typography sx={{ ...styles.standardText }}>Нижнее подключение</Typography>
						<Box sx={{
                            paddingLeft: '10px'
                        }}>
							<Box id='2050-9016-12'>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2050-9016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2050</Typography>
								</a>
							</Box>
							<Box id='2057-9016-12'>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2057-9016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2057</Typography>
								</a>
							</Box>
							<Box id='3050-9016-12'>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3050-9016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3050</Typography>
								</a>
							</Box>
							<Box id='3057-9016-12'>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3057-9016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3057</Typography>
								</a>
							</Box>
						</Box>
					</Grid>
				</Grid>
			</Box>

            {/* Высокие */}
            <Box sx={{
                marginTop: '40px'
            }}>
				<Divider
					variant='fullWidth'
					textAlign='left'
				>
					<Typography
						component='h3'
						sx={{ ...styles.standardText, color: '#ef7d00' }}
					>
						Высокие радиаторы (от 150 см)
					</Typography>
				</Divider>
				{/* <Typography component="h3" sx={ { ...styles.standardTextThin } }>
              Такие радиаторы уже нельзя поставить под окна. Но они отлично подходят для установки на узкие ниши. Занимая мало места, высокие радиаторы обеспечивают высокую тепловую мощность.
          </Typography> */}
				<Grid
					container
					spacing={2}
					sx={{
                        // Grid v2 считает spacing через gap: +16px вместо прежнего padding-top элементов
                        marginTop: '21px'
                    }}
				>
					<Grid
                        size={{
                            xs: 12,
                            md: 6
                        }}>
						<Typography sx={{ ...styles.standardText }}>Боковое подключение</Typography>
						<Box sx={{
                            paddingLeft: '10px'
                        }}>
							<Box
                                id='2180-9016-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2180-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2180</Typography>
								</a>
							</Box>
							<Box
                                id='2180-7016-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2180-7016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2180 (RAL 7016)</Typography>
								</a>
							</Box>
							<Box
                                id='2180-sf3-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2180-sf3-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>
										Arbonia 2180 (SF-3 Anthrazit metallic)
									</Typography>
								</a>
							</Box>
							<Box
                                id='2180-9005-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2180-9005-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2180 (RAL 9005 matt)</Typography>
								</a>
							</Box>
							<Box
                                id='3180-9016-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3180-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3180</Typography>
								</a>
							</Box>
							<Box
                                id='3180-7016-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3180-7016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3180 (RAL 7016)</Typography>
								</a>
							</Box>
							<Box
                                id='3180-sf3-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3180-sf3-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>
										Arbonia 3180 (SF-3 Anthrazit metallic)
									</Typography>
								</a>
							</Box>
						</Box>
					</Grid>
					<Grid
                        size={{
                            xs: 12,
                            md: 6
                        }}>
						<Typography sx={{ ...styles.standardText }}>Нижнее подключение</Typography>
						<Box sx={{
                            paddingLeft: '10px'
                        }}>
							<Box
                                id='2180-9016-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2180-9016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2180</Typography>
								</a>
							</Box>
							<Box
                                id='2180-7016-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2180-7016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2180 (RAL 7016)</Typography>
								</a>
							</Box>
							<Box
                                id='2180-sf3-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2180-sf3-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>
										Arbonia 2180 (SF-3 Anthrazit metallic)
									</Typography>
								</a>
							</Box>
							<Box
                                id='2180-9005-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2180-9005-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2180 (RAL 9005 matt)</Typography>
								</a>
							</Box>
							<Box
                                id='3180-9016-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3180-9016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3180</Typography>
								</a>
							</Box>
							<Box
                                id='3180-7016-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3180-7016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3180 (RAL 7016)</Typography>
								</a>
							</Box>
							<Box
                                id='3180-sf3-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3180-sf3-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>
										Arbonia 3180 (SF-3 Anthrazit metallic)
									</Typography>
								</a>
							</Box>
						</Box>
					</Grid>
				</Grid>
			</Box>

            {/* Низкие радиаторы */}
            <Box sx={{
                marginTop: '40px'
            }}>
				<Divider
					variant='fullWidth'
					textAlign='left'
				>
					<Typography
						component='h3'
						sx={{ ...styles.standardText, color: '#ef7d00' }}
					>
						Невысокие радиаторы (до 40 см)
					</Typography>
				</Divider>
				{/* <Typography component="h3" sx={ { ...styles.standardTextThin } }>
              Радиаторы для установки под окна с низкими подоконниками (50-60 см), а также для монтажа на ножки перед панорамными окнами
          </Typography> */}
				<Grid
					container
					spacing={2}
					sx={{
                        // Grid v2 считает spacing через gap: +16px вместо прежнего padding-top элементов
                        marginTop: '21px'
                    }}
				>
					<Grid
                        size={{
                            xs: 12,
                            md: 6
                        }}>
						<Typography sx={{ ...styles.standardText }}>Боковое подключение</Typography>
						<Box sx={{
                            paddingLeft: '10px'
                        }}>
							<Box
                                id='2030-9016-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/2030-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 2030</Typography>
								</a>
							</Box>
							<Box
                                id='3030-9016-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3030-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3030</Typography>
								</a>
							</Box>
							<Box
                                id='3037-9016-12'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3037-9016-12'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3037</Typography>
								</a>
							</Box>
						</Box>
					</Grid>
					<Grid
                        size={{
                            xs: 12,
                            md: 6
                        }}>
						<Typography sx={{ ...styles.standardText }}>Нижнее подключение</Typography>
						<Box sx={{
                            paddingLeft: '10px'
                        }}>
							<Box
                                id='3030-9016-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3030-9016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3030</Typography>
								</a>
							</Box>
							<Box
                                id='3030-9005-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3030-9005-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3030 (RAL 9005 matt)</Typography>
								</a>
							</Box>
							<Box
                                id='3037-9016-69tvv'
                                sx={{
                                    paddingTop: '50px',
                                    marginTop: '-50px'
                                }}>
								<a
									style={{ textDecoration: 'none' }}
									href='/models/3037-9016-69tvv'
								>
									<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia 3037</Typography>
								</a>
							</Box>
						</Box>
					</Grid>
				</Grid>
			</Box>

            {/* Популярные подборки */}
            <Box sx={{
                marginTop: '40px'
            }}>
				<Grid
					container
					spacing={2}
				>
					<Grid size={12}>
						<Divider
							variant='fullWidth'
							textAlign='left'
						>
							<Typography
								component='h3'
								sx={{ ...styles.standardText, color: '#ef7d00' }}
							>
								Популярные подборки
							</Typography>
						</Divider>
					</Grid>
					<Grid
                        size={{
                            xs: 12,
                            md: 6
                        }}>
						{/* <Typography sx={ { ...styles.standardText } }>
                              По цвету
                          </Typography> */}
						<Box sx={{
                            paddingLeft: '10px'
                        }}>
							<a
								style={{ textDecoration: 'none' }}
								href='/catalog/standard'
							>
								<Typography sx={{ ...styles.standartTextThinLink }}>Радиаторы под окно (склад)</Typography>
							</a>
							<a
								style={{ textDecoration: 'none' }}
								href='/catalog/low-models'
							>
								<Typography sx={{ ...styles.standartTextThinLink }}>Низкие радиаторы (склад)</Typography>
							</a>
							<a
								style={{ textDecoration: 'none' }}
								href='/catalog/high-models'
							>
								<Typography sx={{ ...styles.standartTextThinLink }}>Вертикальные радиаторы (склад)</Typography>
							</a>
						</Box>
					</Grid>
					<Grid
                        size={{
                            xs: 12,
                            md: 6
                        }}>
						<Box sx={{
                            paddingLeft: '10px'
                        }}>
							<a
								style={{ textDecoration: 'none' }}
								href='/catalog/ral9016'
							>
								<Typography sx={{ ...styles.standartTextThinLink }}>Arbonia RAL 9016 (склад)</Typography>
							</a>
						</Box>
					</Grid>
				</Grid>
			</Box>
        </Box>
    );
}
