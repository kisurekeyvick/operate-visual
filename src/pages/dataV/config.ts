const randomValue = (number: number) => {
    return Math.floor(Math.random() * number) + 10
}

const getLeftTopData = () => ([
    { value: randomValue(40), name: '在建线路长' },
    { value: randomValue(70), name: '规划线路长' },
    { value: randomValue(130), name: '运营里程' },
    { value: randomValue(100), name: '运营车公里' },
])

const getLeftCenterData = () => ([
    ['2018', randomValue(500)],
    ['2019', randomValue(350)],
    ['2020', randomValue(580)],
    ['2021', randomValue(750)],
    ['2022', randomValue(300)],
    ['2023', randomValue(450)],
    ['2024', randomValue(300)],
])

const getLeftBottomData = () => ([
    ['上海', randomValue(75)],
    ['北京', randomValue(49)],
    ['成都', randomValue(39)],
    ['广州', randomValue(29)],
    ['深圳', randomValue(20)],
    ['杭州', randomValue(13)],
    ['武汉', randomValue(10)],
    ['重庆', randomValue(9)],
    ['南京', randomValue(8)],
    ['青岛', randomValue(7)],
])

const getRightTopData = () => ([
    { value: randomValue(40), name: '在建线路长' },
    { value: randomValue(70), name: '规划线路长' },
])

const getRightCenterData = () => ([
    { name: '北京', value: randomValue(57) },
    { name: '上海', value: randomValue(87) },
    { name: '成都', value: randomValue(60) },
    { name: '广州', value: randomValue(31) },
    { name: '深圳', value: randomValue(10) },
])

const getRightBottomData = () => ([
    { name: '2021', value: [randomValue(22), randomValue(35)] },
    { name: '2022', value: [randomValue(46), randomValue(41)] },
    { name: '2023', value: [randomValue(19), randomValue(12)] },
    { name: '2024', value: [randomValue(4), randomValue(2)] },
])

export const mockApi = {
    laodLeftTopData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodLeftCenterData: (p?: any) => Promise.resolve(getLeftCenterData()),
    laodLeftBottomData: (p?: any) => Promise.resolve(getLeftBottomData()),
    laodRightTopData: (p?: any) => Promise.resolve(getRightTopData()),
    laodRightCenterData: (p?: any) => Promise.resolve(getRightCenterData()),
    laodRightBottomData: (p?: any) => Promise.resolve(getRightBottomData()),
}
