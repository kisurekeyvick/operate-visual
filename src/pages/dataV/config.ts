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

export const mockApi = {
    laodLeftTopData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodLeftCenterData: (p?: any) => Promise.resolve(getLeftCenterData()),
    laodLeftBottomData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodRightTopData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodRightCenterData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodRightBottomData: (p?: any) => Promise.resolve(getLeftTopData()),
}
