const getLeftTopData = () => ([
    { value: 40, name: '博士' },
    { value: 60, name: '大专' },
    { value: 80, name: '本科' },
    { value: 100, name: '硕士' },
])

export const mockApi = {
    laodLeftTopData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodLeftCenterData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodLeftBottomData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodRightTopData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodRightCenterData: (p?: any) => Promise.resolve(getLeftTopData()),
    laodRightBottomData: (p?: any) => Promise.resolve(getLeftTopData()),
}
