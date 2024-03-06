import * as echarts from 'echarts';

export const buildChartData = (source: any): any => {
    const { xAxisData, seriesData } = (source || []).reduce((pre: {
        xAxisData: string[]
        seriesData: string[]
    }, cur: any) => {
        const [xAxisDataItem, seriesDataItem] = cur;
        pre.xAxisData.push(xAxisDataItem);
        pre.seriesData.push(seriesDataItem);
        return pre;
    }, {
        xAxisData: [],
        seriesData: []
    })

    // 绘制左侧面
    const CubeLeft = echarts.graphic.extendShape({
        shape: {
            x: 0,
            y: 0,
        },
        buildPath: function (ctx, shape) {
            // 会canvas的应该都能看得懂，shape是从custom传入的
            const xAxisPoint = shape.xAxisPoint;
            const c0 = [shape.x + 3.5, shape.y];
            const c1 = [shape.x - 11.5, shape.y - 3];
            const c2 = [xAxisPoint[0] - 11.5, xAxisPoint[1] - 6.5];
            const c3 = [xAxisPoint[0] + 3.5, xAxisPoint[1]];
            ctx.moveTo(c0[0], c0[1])
                // @ts-ignore
                .lineTo(c1[0], c1[1])
                .lineTo(c2[0], c2[1])
                .lineTo(c3[0], c3[1])
                .closePath();
        },
    });

    // 绘制右侧面
    const CubeRight = echarts.graphic.extendShape({
        shape: {
            x: 0,
            y: 0,
        },
        buildPath: function (ctx, shape) {
            const xAxisPoint = shape.xAxisPoint;
            const c1 = [shape.x + 3, shape.y];
            const c2 = [xAxisPoint[0] + 3, xAxisPoint[1]];
            const c3 = [xAxisPoint[0] + 12, xAxisPoint[1] - 7];
            const c4 = [shape.x + 12, shape.y - 7];

            ctx.moveTo(c1[0], c1[1])
                // @ts-ignore

                .lineTo(c2[0], c2[1])
                .lineTo(c3[0], c3[1])
                .lineTo(c4[0], c4[1])
                .closePath();
        },
    });

    // 绘制顶面
    const CubeTop = echarts.graphic.extendShape({
        shape: {
            x: 0,
            y: 0,
        },
        buildPath: function (ctx, shape) {
            const c1 = [shape.x + 3.5, shape.y];
            const c2 = [shape.x + 12.5, shape.y - 7.5]; //右点
            const c3 = [shape.x - 2.5, shape.y - 10];
            const c4 = [shape.x - 11.5, shape.y - 3];

            ctx.moveTo(c1[0], c1[1])
                // @ts-ignore

                .lineTo(c2[0], c2[1])
                .lineTo(c3[0], c3[1])
                .lineTo(c4[0], c4[1])
                .closePath();
        },
    });

    echarts.graphic.registerShape('CubeLeft', CubeLeft);
    echarts.graphic.registerShape('CubeRight', CubeRight);
    echarts.graphic.registerShape('CubeTop', CubeTop);

    const randomVal = {
        backgroundColor: "transparent",
        // title: {
        //     // text: '单位：个',
        //     textStyle: {
        //         color: '#7ebaf2',
        //         fontWeight: '800',
        //         fontSize: 9,
        //     },
        //     left: '18px',
        //     top: '1%'
        // },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            formatter: function(params: any, ticket: any, callback: Function) {
                const item = params[1]
                return item.name + ' : ' + item.value;
            }
        },
        grid: {
            left: '0%',
            right: '5%',
            top: '15%',
            bottom: '1%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: xAxisData,
            axisLine: {
                show: true,
                lineStyle: {
                    color: 'transparent'
                }
            },
            axisTick: {
                show: false,
                length: 0,
                alignWithLabel: true,
                lineStyle: {
                    color: '#7DFFFD'
                }
            },
            axisLabel: {
                fontSize: 9,
                color: '#fff'
            }
        },
        yAxis: {
            type: 'value',
            show: false,
        },
        // yAxis: {
        //     type: 'value',
        //     min:0,
        //     axisLine: {
        //         show: true,
        //         lineStyle: {
        //             color: '#7ebaf2'
        //         }
        //     },
        //     splitLine: {
        //         show: false
        //     },
        //     splitArea: {
        //         show: true,
        //         areaStyle: {
        //             color: [
        //                 "rgba(26,50,83,1)",
        //                 "rgba(30,57,92,1)",
        //             ]
        //         }
        //     },
        //     axisTick: {
        //         show: false
        //     },
        //     axisLabel: {
        //         fontSize: 12
        //     },
        //     boundaryGap: ['20%', '20%']
        // },
            series: [
                {
                    type: 'custom',
                    renderItem: (params: any, api: any) => {
                        const cubeLeftStyle = new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                            offset: 0,
                            color: 'rgba(66,143,225, 1)',
                        }, {
                            offset: 1,
                            color: 'rgba(53,209,251, 1)',
                        }])
                        const cubeRightStyle = new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                            offset: 0,
                            color: 'rgba(53,209,251, 0.3)',
                        }, {
                            offset: 1,
                            color: 'rgba(53,209,251, 0.3)',
                        }])

                        const cubeTopStyle=new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                            offset: 0,
                            color: 'rgba(66,143,225, 1)'
                        }, {
                            offset: 1,
                            color: 'rgba(66,143,225, 1)'
                        }])

                        const location = api.coord([api.value(0), api.value(1)])

                        return {
                            type: 'group',
                            children: [
                                {
                                    type: 'CubeLeft',
                                    shape: {
                                        api,
                                        xValue: api.value(0),
                                        yValue: api.value(1),
                                        x: location[0],
                                        y: location[1],
                                        xAxisPoint: api.coord([api.value(0), 0])
                                    },
                                    style: {
                                        fill: cubeLeftStyle
                                    }
                                }, 
                                {
                                    type: 'CubeRight',
                                    shape: {
                                        api,
                                        xValue: api.value(0),
                                        yValue: api.value(1),
                                        x: location[0],
                                        y: location[1],
                                        xAxisPoint: api.coord([api.value(0), 0])
                                    },
                                    style: {
                                        fill:cubeRightStyle
                                    }
                                },
                                {
                                    type: 'CubeTop',
                                    shape: {
                                        api,
                                        xValue: api.value(0),
                                        yValue: api.value(1),
                                        x: location[0],
                                        y: location[1],
                                        xAxisPoint: api.coord([api.value(0), 0])
                                    },
                                    style: {
                                        fill: cubeTopStyle
                                    }
                                },
                            ]
                        }
                    },
                    data: seriesData
                }, {
                    type: 'bar',
                    label: {
                        normal: {
                            show: true,
                            position: 'top',
                            fontSize: 9,
                            color: '#fff',
                            // 调节数字显示高度
                            offset: [2, -7]
                        }
                    },
                    itemStyle: {
                        color: 'transparent'
                    },
                    tooltip: {
    
                    },
                    data: seriesData
                }
            ]
    }

    return randomVal
}