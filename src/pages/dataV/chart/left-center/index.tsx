import React, { FC, useState, useMemo, useEffect } from 'react';
import BorderBoxSeven from '@/components/border-box7';
import * as echarts from 'echarts';
import { dataVActionEnum } from '@/service/enum/dataVEnum';
import { buildChartData } from './config';
import './index.scss';

interface IProps {
    source: {
      [key: string]: any
    }
    [key: string]: any
}

const LeftCenter: FC<IProps> = (props) => {
    const { source, payload } = props;
    const [chartInfo, setChartInfo] = useState<{
        graph: HTMLElement | null,
        chartInstance: echarts.ECharts |null
      }>({
        graph: null,
        chartInstance: null
    });

    /**
     * @function
     * @desc 初始化图标数据
     */
    const initChart = () => {
        const graph = document.getElementById('LeftCenterGraph')!;
        const chartInstance = echarts.init(graph as any);
        setChartInfo({
          graph,
          chartInstance
        });
    }

    useEffect(() => {
        if (chartInfo.chartInstance && source) {
            const { chartInstance } = chartInfo;
            const chartData = buildChartData(source);
            /** 设置chart图表数据 */
            chartInstance.setOption(chartData);
        } else {
            initChart();
        }
    }, [source, chartInfo])

    useEffect(() => {
        if (payload.action === dataVActionEnum.RESIZECHANGE) {
            /** 界面尺寸发生变化 */
            chartInfo.chartInstance?.resize();
        }
    }, [payload])

    return (
        <div className='LeftCenter'>
            <div className='LeftCenter-title'>
                <BorderBoxSeven>
                    <p className='LeftCenter-title_content'>全国轨道交通运行主要指标 </p>
                </BorderBoxSeven>
            </div>
            <div className='LeftCenter-chart'>
                <div id="LeftCenterGraph" style={{width:'100%', height: '100%'}} />
            </div>
        </div>
    )
}

export default LeftCenter
