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
    payload: {
        action: dataVActionEnum | ''
        [key: string]: any
    }
    [key: string]: any
}

const LeftTop: FC<IProps> = (props) => {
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
        const graph = document.getElementById('LeftTopGraph')!;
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
        <div className='LeftTop'>
            <div className='LeftTop-title'>
                <BorderBoxSeven>
                    <p className='LeftTop-title_content'>学历统计</p>
                </BorderBoxSeven>
            </div>
            <div className='LeftTop-chart'>
                <div id="LeftTopGraph" style={{width:'100%', height: '100%'}} />
            </div>
        </div>
    )
}

export default LeftTop
