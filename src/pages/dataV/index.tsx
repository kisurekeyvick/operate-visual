import { storageEnum } from '@/service/enum/storageEnum';
import { Storage } from '@/utils/storage';
import { appStore, compareRegionsActionEnum } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import { useEffect, useRef, useState } from 'react';
import { dataVActionEnum } from '@/service/enum/dataVEnum';
import { cloneDeep, debounce } from 'lodash';
import { mockApi } from './config';
import './index.scss';

/** chart组件 */
import LeftTop from '@/pages/dataV/chart/left-top';
import LeftCenter from '@/pages/dataV/chart/left-center';
import LeftBottom from '@/pages/dataV/chart/left-bottom';
import RightBottom from '@/pages/dataV/chart/right-bottom';
import RightTop from '@/pages/dataV/chart/right-top';
import RightCenter from '@/pages/dataV/chart/right-center';
/** chart组件 */

/** 地图 */
import MapContainer from '@/pages/dataV/map';
/** 弹窗 数据比较 */
import CompareData from '@/pages/dataV/compareData';

import TopMenu from '@/pages/dataV/topMenu';

type Props = {}

const DataVLayout: React.FC<Props> = (props) => {
    /** 当前所在区域 */
    const curAreaCode = useRef<string[]>([]);
    /** 图标数据 */
    const [chartSource, setChartSource] = useState<{
        leftTopData: any
        leftCenterData: any
        leftBottomData: any
        rightTopData: any
        rightCenterData: any
        rightBottomData: any
    }>({
        leftTopData: null,
        leftCenterData: null,
        leftBottomData: null,
        rightTopData: null,
        rightCenterData: null,
        rightBottomData: null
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
    /** 展示比较数据弹窗 */
    const [compareDataDialog, setCompareDataDialog] = useState<{
        show: boolean
        source: {
            [key: string]: any
        }
    }>({
        show: false,
        source: {}
    })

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

    /**
     * @function
     * @desc 弹窗展示比较数据
     */
    const handleCloseCompareData = () => {
        setCompareDataDialog({
            ...compareDataDialog,
            show: false
        })
    }

    const loadData = () => {
        Promise.all([
            mockApi.laodLeftTopData(),
            mockApi.laodLeftCenterData(),
            mockApi.laodLeftBottomData(),
            mockApi.laodRightTopData(),
            mockApi.laodRightCenterData(),
            mockApi.laodRightBottomData()
        ]).then(res => {
            const [
                leftTopData, leftCenterData, leftBottomData,
                rightTopData, rightCenterData, rightBottomData
            ] = res;
            chartSource.leftTopData = leftTopData;
            chartSource.leftCenterData = leftCenterData;
            chartSource.leftBottomData = leftBottomData;
            chartSource.rightTopData = rightTopData;
            chartSource.rightCenterData = rightCenterData;
            chartSource.rightBottomData = rightBottomData;

            setChartSource(cloneDeep(chartSource));
        });
    }

    const handleTopMenuChange = (value: string[]) => {
        curAreaCode.current = value;
        timer.current.loadChartData && clearInterval(timer.current.loadChartData);
        loadData();
        timer.current.loadChartData = setInterval(() => {
            loadData();
        }, 1000 * 10);
    }

    useEffect(() => {
        loadData();
        window.addEventListener('resize', debounceDataVResize);
    
        timer.current.loadChartData = setInterval(() => {
            loadData();
        }, 1000 * 10);

        return () =>  {
            window.removeEventListener('resize', debounceDataVResize);
            timer.current.loadChartData && clearInterval(timer.current.loadChartData);
        }
    }, [])

    useEffect(() => {
        const { action, payload } = appStore?.compareRegionsAction;
        if (action === compareRegionsActionEnum.SHOWCOMPARE) {
            /** 进行展示 */
            /** TODO: 此处是接口获取数据 */
            setCompareDataDialog({
                show: true,
                source: {}
            });
        }
    }, [appStore.compareRegionsAction])

    return (
        <div className='dataV-layout'>
            <div className='dataV-layout_top'>
                <TopMenu onChange={handleTopMenuChange} />
            </div>

            <div className='dataV-layout_left' key={`${payload.time}-left`}>
                <LeftTop source={chartSource.leftTopData} payload={payload} />
                <LeftCenter source={chartSource.leftCenterData} payload={payload} />
                <LeftBottom source={chartSource.leftBottomData} payload={payload} />
            </div>

            <div className='dataV-layout_center'>
                <MapContainer payload={payload} />

                { compareDataDialog.show && (
                    <CompareData 
                        {...compareDataDialog}
                        onClose={handleCloseCompareData}
                    />
                ) }
            </div>

            <div className='dataV-layout_right' key={`${payload.time}-right`}>
                <RightTop source={chartSource.rightTopData} payload={payload} />
                <RightCenter source={chartSource.rightCenterData} payload={payload} />
                <RightBottom source={chartSource.rightBottomData} payload={payload} />
            </div>
        </div>
    )
}

export default observer(DataVLayout)