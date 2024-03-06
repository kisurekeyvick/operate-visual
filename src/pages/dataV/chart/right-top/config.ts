import * as echarts from 'echarts';

const colorList = [
    '48,101,219','218,172,72', "253,75,80",
]

export const buildChartData = (source: any) => {
    const total = (source || []).reduce((pre: number, cur: any) => {
        pre += cur.value
        return pre;
    }, 0)

    const randomVal = {
        grid: {
            left: '0',
            right: '0',
            top: '0',
            containLabel: true
        },
        // tooltip: {
        //     trigger: 'item',
        //     formatter: '{a}<br/>{b}:{c}人'
        // },
        series: [
            {
                name: '性别分布',
                type: 'pie',
                radius: ['65%', '85%'],
                data: source,
                label: {
                    "color": '#fff',
                    formatter(param: any) {
                        return `${param.data.name}:${((param.value / total) * 100).toFixed(2)}%`; // + ' (' + param.percent + '%)';
                    },
                    fontSize: 9,
                },
                itemStyle: {
                    color: (params: any) => {
                        const index = params.dataIndex;
                        return new echarts.graphic.LinearGradient(0, 0, 1, 1,
                            [
                                {
                                    offset: 0,
                                    color: `rgba(${colorList[index]}, 1)`
                                },
                                {
                                    offset: 0.5,
                                    color: `rgba(${colorList[index]}, 1)`
                                },
                                {
                                    offset: 1,
                                    color: `rgba(${colorList[index]}, 1)`
                                }
                            ]
                        );
                    },
                    
                },
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            }
        ]
    }

    return randomVal;
}

