import * as echarts from 'echarts';

const colorList = [
    "41,217,205", "25,160,222", "253,75,80", "53,209,251",
    "145,204,117", "249,199,95", "236,101,104", "155,95,182", "118,192,221", "63,162,115", "250,131,87", "153,96,178", 
    "233,124,203", "84,112,198",
    "241,203,30", "230,118,27", "231,54,59", "0,188,212", "255,20,147", "243,156,18", "211,84,0", "192,57,43", 
    "189,195,199", "127,140,141",
    "232,221,203", "205,179,128", "3,101,100", "3,54,73", "3,22,52", "237,222,139", "251,178,23", "96,143,159", 
    "1,77,103", "254,67,101", 
    "252,157,154", "249,205,173", "200,200,169", "131,175,155", "229,187,129", "161,23,21", "34,8,7", "118,77,57", 
    "17,63,61", "60,79,57", 
    "95,92,51", "179,214,110", "248,147,29", "227,160,93", "178,190,126", "114,111,238", "56,13,49", "89,61,67", 
    "250,218,141", "3,38,58", 
]

export const buildChartData = (source: any): any => {
    const total = (source || []).reduce((pre: number, cur: any) => {
        pre += cur.value
        return pre;
    }, 0)

    const randomVal = {
        toolbox: {
            show: false,
        },
        // tooltip: {
        //     trigger: 'item',
        //     formatter: '{a}<br/>{b}:{c}人'
        // },
        series: [
            {
                name: 'LeftTopChart',
                type: 'pie',
                radius: ['55%', '85%'],
                center: ['50%', '50%'],
                roseType: 'radius',
                itemStyle: {
                    borderRadius: 0,
                    color: (params: any) => {
                        const index = params.dataIndex;
                        // return `rgba(${colorList[index]}, 0.5)`;
                        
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
                label: {
                    color: '#fff',
                    formatter(param: any) {
                        if (param.value === 0) {
                          return '';
                        }
                        
                        return param.name;
                        // return `${param.name}:${((param.value / total) * 100).toFixed(2)}%`;
                    },
                    fontSize: 9,
                },
                labelLine: {
                    smooth: 0.2,
                    length: 10,
                    length2: 15
                },
                data: source
            }
        ]
    }

    return randomVal;
}