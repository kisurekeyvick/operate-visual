const randomValue = (number: number) => {
    return Math.floor(Math.random() * number)
}

const getLeftTopData = () => ([
    { value: randomValue(40), name: '博士' },
    { value: randomValue(70), name: '大专' },
    { value: randomValue(130), name: '本科' },
    { value: randomValue(100), name: '硕士' },
])

const getLeftCenterData = () => ([
    ['A支部', randomValue(500)],
    ['C支部', randomValue(350)],
    ['D支部', randomValue(580)],
    ['E支部', randomValue(750)],
    ['F支部', randomValue(300)],
    ['G支部', randomValue(450)],
    ['H支部', randomValue(300)],
])

const getLeftBottomData = () => ([
    ['8年', randomValue(75)],
    ['13年', randomValue(39)],
    ['16年', randomValue(19)],
    ['17年', randomValue(10)],
    ['18年', randomValue(7)],
    ['19年', randomValue(13)],
    ['20年', randomValue(8)],
    ['25年', randomValue(9)],
    ['35年', randomValue(4)],
])

const getRightTopData = () => ([
    { value: randomValue(40), name: '女' },
    { value: randomValue(70), name: '男' },
])

const getRightCenterData = () => ([
    { name: '18-35岁', value: randomValue(57) },
    { name: '35-55岁', value: randomValue(87) },
    { name: '55-75年', value: randomValue(31) },
    { name: '75岁以上', value: randomValue(10) },
])

const getRightBottomData = () => ([
    { name: '18-35岁', value: [randomValue(22), randomValue(35)] },
    { name: '35-55岁', value: [randomValue(46), randomValue(41)] },
    { name: '55-75年', value: [randomValue(19), randomValue(12)] },
    { name: '75岁以上', value: [randomValue(4), randomValue(2)] },
])

export const mockApi = {
    laodLeftTopData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodLeftCenterData: (p?: any) => Promise.resolve(getLeftCenterData()),
    laodLeftBottomData: (p?: any) => Promise.resolve(getLeftBottomData()),
    laodRightTopData: (p?: any) => Promise.resolve(getRightTopData()),
    laodRightCenterData: (p?: any) => Promise.resolve(getRightCenterData()),
    laodRightBottomData: (p?: any) => Promise.resolve(getRightBottomData()),
}
