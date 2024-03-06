export const buildChartData = (source: any): any => {
    const randomVal = {
        grid: {
            left: '0%',
            top: '10%',
            right: '5%',
            bottom: '1%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            axisLine: {
                show: true,
                lineStyle: {
                    color: 'transparent'
                }
            },
            axisLabel: {
                textStyle: {
                    color: '#fff',
                    fontSize: 9
                },
                rotate:10 // 设置x轴标签旋转角度
            },
        },
        yAxis: {
            type: 'value',
            show: false,
        },
        series: [
            {
                type: 'line',
                symbolSize: 6,
                symbol: 'circle',
                smooth: 0.6,
                lineStyle: {
                    color: '#19a0de',
                    width: 2,
                    type:'dotted'
                },
                itemStyle: {
                    normal: {
                        color: '#19a0de',
                    }
                },
                label: {
                    show: true,
                    position: 'top',
                    color: '#fff',
                    fontSize: 9
                },
                areaStyle: {
                    color: 'rgba(5,56,97, 0.5)', //'#053861'
                },
                data: source
            }
        ]
    }

    console.log('randomVal', randomVal)

    return randomVal;
}