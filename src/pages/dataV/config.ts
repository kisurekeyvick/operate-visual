const getLeftTopData = () => ([
    { value: 40, name: '博士' },
    { value: 70, name: '大专' },
    { value: 130 , name: '本科' },
    { value: 100, name: '硕士' },
])

const getLeftCenterData = () => ([
    ['A支部', 500],
    ['C支部', 350],
    ['D支部', 580],
    ['E支部', 750],
    ['F支部', 300],
    ['G支部', 450],
    ['H支部', 300],
])

const getLeftBottomData = () => ([
    ['8年', 75],
    ['13年', 39],
    ['16年', 19],
    ['17年', 10],
    ['18年', 7],
    ['19年', 13],
    ['20年', 8],
    ['25年', 9],
    ['35年', 4],
])

export const mockApi = {
    laodLeftTopData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodLeftCenterData: (p?: any) => Promise.resolve(getLeftCenterData()),
    laodLeftBottomData: (p?: any) => Promise.resolve(getLeftBottomData()),
    laodRightTopData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodRightCenterData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodRightBottomData: (p?: any) => Promise.resolve(getLeftTopData()),
}
