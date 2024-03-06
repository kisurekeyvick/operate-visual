import { storageEnum } from '@/service/enum/storageEnum';
import { Storage } from '@/utils/storage';
import { appStore } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import { useEffect, useRef, useState } from 'react';
import { dataVActionEnum } from '@/service/enum/dataVEnum';
import { cloneDeep, debounce } from 'lodash';
import { mockApi } from './config';
import './index.scss';

/** chart组件 */
import LeftBottom from '@/pages/dataV/chart/left-bottom';
import LeftTop from '@/pages/dataV/chart/left-top';
import LeftCenter from '@/pages/dataV/chart/left-center';
import RightBottom from '@/pages/dataV/chart/right-bottom';
import RightTop from '@/pages/dataV/chart/right-top';
import RightCenter from '@/pages/dataV/chart/right-center';
/** chart组件 */

type Props = {}

const DataVLayout: React.FC<Props> = (props) => {
    /** 图标数据 */
    const [chartSource, setChartSource] = useState<{
        leftTopData: any
        leftCenterData: any
    }>({
        leftTopData: null,
        leftCenterData: null
    });
    /** 操作数据 */
    const [payload, setPayload] = useState<{
        action: dataVActionEnum | ''
        time: number
    }>({
        action: '',
        time: 0
    });
    /** timer定时器 */
    const timer = useRef<{
        loadChartData: NodeJS.Timer | null
    }>({
        loadChartData: null
    });

    /**
     * @function
     * @desc 界面发生变化触发dataV尺寸更新
     */
    const debounceDataVResize  = debounce(() => {
        setPayload({
            ...payload,
            action: dataVActionEnum.RESIZECHANGE,
            time: Date.now()
        });
    }, 200);

    const loadData = () => {
        Promise.all([
            mockApi.laodLeftTopData(),
            mockApi.laodLeftCenterData()
        ]).then(res => {
            const [leftTopData, leftCenterData] = res;
            chartSource.leftTopData = leftTopData;
            chartSource.leftCenterData = leftCenterData;
            setChartSource(cloneDeep(chartSource));
        });
    }

    useEffect(() => {
        loadData();
        window.addEventListener('resize', debounceDataVResize);
    
        /** TODO：等所有接口都OK，再恢复 */
        // timer.current.loadChartData = setInterval(() => {
        //     loadData();
        // }, 1000 * 10);

        return () =>  {
            window.removeEventListener('resize', debounceDataVResize);
            timer.current.loadChartData && clearInterval(timer.current.loadChartData);
        }
    }, [])

    return (
        <div className='dataV-layout'>
            <div className='dataV-layout_top'>
                
            </div>

            <div className='dataV-layout_left'>
                <LeftTop source={chartSource.leftTopData} payload={payload} />
                <LeftCenter source={chartSource.leftCenterData} payload={payload} />
                <LeftBottom source={{}} payload={payload} />
            </div>

            <div className='dataV-layout_center'>

            </div>

            <div className='dataV-layout_right'>
                <RightTop source={{}} payload={payload} />
                <RightCenter source={{}} payload={payload} />
                <RightBottom source={{}} payload={payload} />
            </div>
        </div>
    )
}

export default observer(DataVLayout)