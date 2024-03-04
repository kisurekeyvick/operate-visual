import { useEffect, useRef, useState } from 'react';
import { D3DrawLine } from '@/pages/admin/fasChart/line/draw-line'; 
import { defsStyle, svgStaticData } from '../static-data';
import './index.scss';
import { omit } from 'lodash';

type Props = {
    chartData: {
        "smokeSensors1": boolean,
        "smokeSensors2": boolean,
        "smokeSensors3": boolean,
        "smokeSensors4": boolean,
        "smokeSensors5": boolean,
        "smokeSensors6": boolean,
        "smokeSensors7": boolean,
        "smokeSensors8": boolean,
        "manualAlarm1": boolean,
        "manualAlarm2": boolean,
        "manualAlarm3": boolean,
        "manualAlarm4": boolean,
        "gasStatus": boolean
        [key: string]: any
    }
    svgAction: {
        actionName: string,
        time: number
    }
    [key: string]: any
}

const Line: React.FC<Props> = (props) => {
    const [svgGroup, setSvgGroup] = useState<D3DrawLine>()

    /**
     * @function
     * @desc 渲染线条
     */
    const renderLine = () => {
        const svgInstance = new D3DrawLine({
            svgId: '#fas-svg',
            defsStyle,
            svgStaticData
        });

        /** 赋值到state */
        setSvgGroup(svgInstance);
    }
    
    useEffect(() => {
        renderLine();
    }, [])

    useEffect(() => {
        const { actionName, time } = props.svgAction;
        if (actionName === 'svgAdapter' && time > 0) {
            svgGroup?.pageReAdapter();
        }
    }, [props.svgAction])

    useEffect(() => {
        if (props.chartData) {
            const { smokeSensors1, smokeSensors2, smokeSensors3,
                smokeSensors4, smokeSensors5, smokeSensors6,
                smokeSensors7, smokeSensors8, manualAlarm1,
                manualAlarm2, manualAlarm3, manualAlarm4
            } = props.chartData;

            const list: Array<{
                useSVG: 'smokeFireSVGPath' | 'manualAlarmSVGPath'
                color: string
                x: number
                y: number
            }> = [
                /** 烟雾传感器 */
                {  useSVG: 'smokeFireSVGPath', color: !smokeSensors1 ? '#0cff00' : 'red', x: 352.07, y: 870 },
                {  useSVG: 'smokeFireSVGPath', color: !smokeSensors2 ? '#0cff00' : 'red', x: 2600, y: 870 },
                {  useSVG: 'smokeFireSVGPath', color: !smokeSensors3 ? '#0cff00' : 'red', x: 1200, y: 970 },
                {  useSVG: 'smokeFireSVGPath', color: !smokeSensors4 ? '#0cff00' : 'red', x: 228.2, y: 1400 },
                {  useSVG: 'smokeFireSVGPath', color: !smokeSensors5 ? '#0cff00' : 'red', x: 900, y: 1300 },
                {  useSVG: 'smokeFireSVGPath', color: !smokeSensors6 ? '#0cff00' : 'red', x: 1500, y: 1300 },
                {  useSVG: 'smokeFireSVGPath', color: !smokeSensors7 ? '#0cff00' : 'red', x: 2000, y: 1300 },
                {  useSVG: 'smokeFireSVGPath', color: !smokeSensors8 ? '#0cff00' : 'red', x: 2600, y: 1470 },
                /** 手动报警器 */
                {  useSVG: 'manualAlarmSVGPath', color: !manualAlarm1 ? '#0cff00' : 'red', x: 350, y: 1500 },
                {  useSVG: 'manualAlarmSVGPath', color: !manualAlarm2 ? '#0cff00' : 'red', x: 1700, y: 970 },
                {  useSVG: 'manualAlarmSVGPath', color: !manualAlarm3 ? '#0cff00' : 'red', x: 2800, y: 970 },
                {  useSVG: 'manualAlarmSVGPath', color: !manualAlarm4 ? '#0cff00' : 'red', x: 2800, y: 1400 },
            ]

            svgGroup?.drawWarnSvgGroup(list);
        }
    }, [props.chartData])

    return (
        <div className='line-container'>
            <svg
                className="fas-svg"
                id='fas-svg'
                width="100vw"
                height="calc(100vh - 214px)"
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 3029.98 2009.88"
            ></svg>
        </div>
    )
}

export default Line
