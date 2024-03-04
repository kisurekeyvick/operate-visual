export const loadChartData = () => {
    return new Promise((resolve, reject) => {
        resolve({
            code: 0,
            data: {

            }
        });
    });
}

export const radioOptions = [
    { label: 'A端站厅层', value: 'A' },
    { label: '站厅层公共区', value: 'B' },
    { label: 'B端站厅层一', value: 'C' },
    { label: 'B端站厅层二', value: 'D' },
];

export const dateList: {
    [key: string]: string
} = {
    '0': '星期日',
    '1': '星期一',
    '2': '星期二',
    '3': '星期三',
    '4': '星期四',
    '5': '星期五',
    '6': '星期六',
}

export interface messageListItem {
    title: string
    time: number
    controlName: string
    description: string
}

