import * as echarts from 'echarts';

export const buildChartData = (source: any): any => {
    const yAxisData = source.map((item: any) => item.name);
    const seriesData = source.map((item: any) => item.value);

    const randomVal = {
        // tooltip: {
        //     trigger: 'axis',
        //     formatter: '{a}<br/>{b}:{c}人',
        //     axisPointer: {
        //       type: 'shadow'
        //     }
        // },
        grid: {
            left: '2%',
            top: '3%',
            right: '2%',
            width: '100%',
            height: '95%',
            containLabel: true
        },
        xAxis: {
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
        },
        yAxis: {
            type: 'category',
            data: yAxisData,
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
        },
        series: [
            {
                name: '职称级别分布',
                type: 'bar',
                data: seriesData,
                barWidth: '20',
                itemStyle: {
                    barBorderRadius: [2, 2, 0, 0],
                    color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                            {//代表渐变色从正上方开始
                                offset: 0, //offset范围是0~1，用于表示位置，0是指0%处的颜色
                                color: 'rgb(1,29,33)'
                            }, //柱图渐变色
                            {
                                offset: 0.4, //指100%处的颜色
                                color: 'rgb(52,229,167, 0.5)'
                            },
                            {
                                offset: 1, //指100%处的颜色
                                color: 'rgb(52,229,167)'
                            }
                        ]
                    ),
                },
                // color: rgbaList['orange'](1),
                label: {
                    "normal": {
                        "show": true,
                        position: 'insideRight',
                        formatter(param: any) {
                            if (param.value === 0) {
                                return '';
                            }
                            
                            //   return `${param.name}:${param.value}人`;
                            return ` ${param.value}万公里`;
                        },
                        color: '#000',
                        fontSize: 9
                    },
                }
            },
        ]
    }

    console.log('randomVal', JSON.stringify(randomVal))
    return randomVal
}