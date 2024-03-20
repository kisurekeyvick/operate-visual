import React, { FC, useState, useMemo, useEffect, useRef } from 'react';
import { appStore, mapActionEnum } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import * as echarts from 'echarts';
import china from '@/utils/chinaUtil/china.json';
import {  buildChartData, getRegionInfo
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
    const chartInfoRef = useRef<{
        graph: HTMLElement | null,
        chartInstance: echarts.ECharts |null
      }>({
        graph: null,
        chartInstance: null
    });
    /** 选中的区域，用于比较数据 */
    const compareRegionList = useRef<string[]>([])

    /**
     * @function
     * @desc 监听地图点击
     * @param params 
     */
    const listenChartClick = (params: any) => {
        const { name } = params;
        const index = compareRegionList.current.findIndex(i => i === name);
        if (index > -1) {
            compareRegionList.current.splice(index, 1);
        } else {
            compareRegionList.current.push(name);
        }

        /** 开始执行选中效果 */
        const regions = compareRegionList.current.map(item => {
            return {
                name: item, 
                itemStyle: {
                    normal: {
                        areaColor: "#069", 
                    },
                },
            }
        })
        /** 更新store，存储比较的区域 */
        appStore.setCompareRegions(compareRegionList.current);
        /** 更新选中内容展示 */
        const config = {
            zoom: 1.23,
            regions
        };
        const chartData: any = buildChartData(config);
        /** 设置chart图表数据 */
        chartInfoRef.current.chartInstance!.setOption(chartData);
    }

    /**
     * @function
     * @desc 初始化地图
     */
    const initChart = () => {
        const graph = document.getElementById('MapID')!;
        const chartInstance = echarts.init(graph as any);
        setChartInfo({
            graph,
            chartInstance
        });
        chartInfoRef.current = {
            graph,
            chartInstance
        };
        chartInstance.on('click', listenChartClick)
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
            compareRegionList.current = [];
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
                const { cp } = value.properties
                config = {
                    regions,
                    zoom: 3,
                    center: cp
                }
            } else {
                config = {
                    regions: [],
                    zoom: 1.23,
                    center: [104.114129, 37.550339]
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
