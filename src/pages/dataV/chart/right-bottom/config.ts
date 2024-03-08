import * as echarts from 'echarts';

export const buildChartData = (source: any): any => {
    let xAxisData: string[] = [];
    let serieManData: string[] = [];
    let serieWoManData: string[] = [];
    (source || []).forEach((sourceItem: any) => {
        const { name, value } = sourceItem;
        const [male, female] = value || [];
        xAxisData.push(name);
        serieManData.push(male);
        serieWoManData.push(female);
    })

    const randomVal = {
        legend: {
            data: ['运营里程', '在建路线'],
            top: '1%',
            right: '3%',
            textStyle: {
                color: '#fff',
                fontSize: 9
            },
            itemHeight: 9,
            itemWidth: 15
        },
        grid: {
            left: '0%',
            top: '8%',
            right: '2%',
            width: '100%',
            height: '90%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                data: xAxisData,
                axisLine:{
                    show:false
                },
                axisTick: {
                    show:false,
                    alignWithLabel: true,
                },
                axisLabel: {//y轴文字的配置
                    textStyle: {
                        color: "#fff",
                        fontSize: 8
                    },
                   // formatter: '{value} %'//y轴的每一个刻度值后面加上‘%’号
                },
            }
        ],
        yAxis: [
            {
                type: 'value',
                splitLine:{
                    show:false
                },
                axisLine:{     //x轴坐标轴
                    "show":false
                },
                axisLabel:{
                    show: false
                },
                axisTick: {		//x轴刻度线
                    show:false
                },
                
            }
        ],
        series: [
            {
                name: '运营里程',
                type: 'bar',
                barGap: 0,
                emphasis: {
                    focus: 'series'
                },
                data: serieManData,
                barWidth: '27',
                itemStyle: {
                    color: '#6889fc'
                },
                // color: rgbaList['orange'](1),
                label: {
                    "normal": {
                        "show": true,
                        position: 'top',
                        formatter(param: any) {
                            if (param.value === 0) {
                                return '';
                            }
                            
                            //   return `${param.name}:${param.value}人`;
                            return ` ${param.value}人`;
                        },
                        color: '#fff',
                        fontSize: 9
                    },
                }
            },
            {
                name: '在建路线',
                type: 'bar',
                emphasis: {
                    focus: 'series'
                },
                data: serieWoManData,
                barWidth: '27',
                itemStyle: {
                    color: '#fd6568'
                },
                // color: rgbaList['orange'](1),
                label: {
                    "normal": {
                        "show": true,
                        position: 'top',
                        formatter(param: any) {
                            if (param.value === 0) {
                                return '';
                            }
                            
                            //   return `${param.name}:${param.value}人`;
                            return ` ${param.value}人`;
                        },
                        color: '#fff',
                        fontSize: 9
                    },
                }
            },
          ]
    }

    return randomVal
}