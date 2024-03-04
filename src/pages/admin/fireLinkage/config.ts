export interface ICardItem {
    id: string
    title: string
    indicatorList: Array<{
        serialNum: string
        signalDescription: string
        signalStatus: string
        signalStatusName: string
        [key: string]: any
    }>
    [key: string]: any
}

export const statusEnum: {
    [key: string]: any
} = {
    NORMAL: '正常',
    ABNORMAL: '不正常',
    AUTO: '自动'
}

export const getMockCardListData = () => {
    return new Promise((resolve, reject) => {
        const list = Array(15).fill('').map((i, index) => {
            return {
                id: Math.random(),
                title: '综合监控设备室',
                indicatorList: Array(10).fill('').map((item, _index) => {
                    const enumStatusList = ['NORMAL', 'ABNORMAL', 'AUTO'];
                    const randomIndex = Math.abs(Math.ceil(Math.random() * 3 - 1));
                    const signalStatus = enumStatusList[randomIndex];
                    const numStr = _index > 10 ? String(_index) : `0${_index}`;

                    return {
                        serialNum: `QUL1N0${numStr}`,
                        signalDescription: '气体电磁阀输出',
                        signalStatus,
                        signalStatusName: statusEnum[signalStatus]
                    };
                })
            }
        })

        setTimeout(() => {
            resolve({
                code: 0,
                data: list
            })
        }, 1000);
    });
}