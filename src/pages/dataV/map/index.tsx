import React, { FC, useState, useMemo, useEffect, useRef } from 'react';
import { appStore, mapActionEnum } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import * as echarts from 'echarts';
import china from './china.json';
import { scatterGeo, scatterVal, convertScatterData,
    buildChartData
} from './config';
import { dataVActionEnum } from '@/service/enum/dataVEnum';
import './index.scss';
import { message } from 'antd';

declare const BMapGL: any

interface IProps {
    payload: {
        action: dataVActionEnum | ''
        [key: string]: any
    }
    [key: string]: any
}

const MapContainer: FC<IProps> = (props) => {
    const { payload } = props;
    const [chartInfo, setChartInfo] = useState<{
        graph: HTMLElement | null,
        chartInstance: echarts.ECharts |null
      }>({
        graph: null,
        chartInstance: null
    });

    const initChart = () => {
        const graph = document.getElementById('MapID')!;
        const chartInstance = echarts.init(graph as any);
        setChartInfo({
            graph,
            chartInstance
        });
    }

    useEffect(() => {
        if (chartInfo.chartInstance) {
            const { chartInstance } = chartInfo;
            echarts.registerMap('china', china)
            const chartData: any = buildChartData();
            /** 设置chart图表数据 */
            chartInstance.setOption(chartData);
        }
    }, [chartInfo])

    useEffect(() => {
        initChart();
    }, [])

    useEffect(() => {
        if (payload.action === dataVActionEnum.RESIZECHANGE) {
            /** 界面尺寸发生变化 */
            chartInfo.chartInstance?.resize();
        }
    }, [payload])

    useEffect(() => {
        if (appStore.mapAction.action === mapActionEnum.LOCATIONANDAREADRAW) {
            const { value, areaName } = appStore.mapAction.payload;
            const regions = [{
                name: areaName, 
                itemStyle: {
                    normal: {
                        areaColor: "#069", 
                    },
                },
            }];

            let config = {};
            if (areaName) {
                const { cp } = value[0].properties
                config = {
                    regions,
                    zoom: 3,
                    center: cp
                }
            } else {
                config = {
                    regions: [],
                    zoom: 1.23
                }
            }
            
            const chartData: any = buildChartData(config);
            /** 设置chart图表数据 */
            chartInfo.chartInstance!.setOption(chartData);
        }
    }, [appStore.mapAction])

    return (
        <div className='MapContainer'>
            <div id="MapID"></div>
        </div>
    )
}

export default observer(MapContainer)
