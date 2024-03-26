import { Modal, Cascader, message, Spin, Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import React, { FC, useState, useMemo, useEffect } from 'react';
import BorderBoxSeven from '@/components/border-box7';
import { debounce } from 'lodash';
import ChinaArea from '@/utils/chinaUtil/chinaArea.json';
import { getAreaNameList } from '@/utils/chinaUtil/index';
import { appStore } from '@/store/appStore';
import './index.scss';

interface IProps {
    source: {
        [key: string]: any
    }
    onClose: Function
    [key: string]: any
}

const CompareData: FC<IProps> = (props) => {
    const [locationVal, setLocationVal] = useState<Array<string[]>>([]);
    const { source, payload } = props;
    /** 渲染列表数据 */
    const [list, setList] = useState<any[]>([]);
    /** loading */
    const [loading, setLoading] = useState<boolean>(false);

    /**
     * @function
     * @desc 切换地方
     * @param value 
     */
    const handleCascaderChange: any = (codeList: Array<string[]>) => {
        if (codeList.length > 4) {
            message.error('最多选择4个区域');
        } else {
            setLocationVal(codeList);
        }
    }

    /**
     * @function
     * @desc 加载数据
     */
    const loadData = () => {
        setLoading(true);
        setTimeout(() => {
            const nextList = locationVal.map((areaCode: string[]) => {
                const nameList = getAreaNameList(areaCode);

                return {
                    areaName: nameList[nameList.length - 1],
                    /** 运营里程 */
                    operatingMileage: (Math.random() * 1000).toFixed(2),
                    /** 路线长度 */
                    lineLength: (Math.random() * 1000).toFixed(2),
                    /** 客运量 */
                    passengerVolume: (Math.random() * 1000).toFixed(2),
                    /** 供电电压 */
                    supplyVoltage: (Math.random() * 10).toFixed(2),
                    /** 综合参数 */
                    comprehensiveParameters: {
                        /** 在建线路数 */
                        lineNumber: 5,
                        /** 乘客满意度 */
                        passengerSatisfaction: '非常满意',
                        /** 日均客运量 */
                        dailyPassengerVolume: (Math.random() * 1000).toFixed(2),
                        /** 平均票价 */
                        averageFare: 5,
                        /** 规划线路数 */
                        plannedLineNumber: (Math.random() * 20).toFixed(0),
                        /** 规划运营里程 */
                        plannedOperatingMileage: (Math.random() * 1000).toFixed(2)
                    }
                }
            });
            setList(nextList);
            setLoading(false);
        }, 1000 * 1);
    }

    const debounceLoadData = debounce(() => {
        loadData();
    }, 1000);

    useEffect(() => {
        debounceLoadData();
    }, [locationVal])

    return (
        <Modal
            onCancel={() => props.onClose()}
            footer={null}
            open
            wrapClassName='CompareData-modal'
            width={850}
            maskClosable={false}
        >
            <BorderBoxSeven>
                <div className='compare-content'>
                    <div className='search-control'>
                        <div className='search-control__item'>
                            <span className='search-control__item-label'>区域：</span>
                            <Cascader 
                                className='search-control_mapSelect'
                                options={ChinaArea} 
                                value={locationVal}
                                onChange={handleCascaderChange} 
                                changeOnSelect
                                allowClear
                                expandTrigger="hover"
                                placeholder="请选择" 
                                multiple
                                maxTagCount={4}
                                style={{
                                    width: '100%'
                                }}
                            />

                            <Button className='search-control_btn' icon={<DownloadOutlined />} type='primary'>导出</Button>
                        </div>
                    </div>

                    <Spin 
                        spinning={loading} 
                        tip={<span className='compare-spin_tip'>Loading...</span>} 
                        size={'large'}
                        className='compare-spin'
                    >
                        <div className='comparelist'>
                            <div className='comparelist-item indicator'>
                                <div className='indicator-item'>区域</div>
                                <div className='indicator-item'>运营里程</div>
                                <div className='indicator-item'>路线长度</div>
                                <div className='indicator-item'>客运量</div>
                                <div className='indicator-item'>供电电压</div>
                                <div className='indicator-item multiple'>
                                    <div className='indicator-item_main'>综合参数</div>
                                    <div className='indicator-item_subIndicator'>在建线路数</div>
                                    <div className='indicator-item_subIndicator'>乘客满意度</div>
                                    <div className='indicator-item_subIndicator'>日均客运量</div>
                                    <div className='indicator-item_subIndicator'>平均票价</div>
                                    <div className='indicator-item_subIndicator'>规划线路数</div>
                                    <div className='indicator-item_subIndicator'>规划运营里程</div>
                                </div>
                            </div>
                            <div className='scroll-box'>
                                {
                                    list.map((listItem, index: number) => {
                                        return (
                                            <div 
                                                key={index} 
                                                className={`comparelist-item dragable ${index % 2 === 0 ? 'even' : 'odd'}`}
                                                draggable
                                                style={{
                                                    animation: `bounceInRight ${0.5 + index * 0.1}s`
                                                }}
                                            >
                                                <div className='indicator-value'>{listItem.areaName}</div>
                                                <div className='indicator-value'>{listItem.operatingMileage} 公里</div>
                                                <div className='indicator-value'>{listItem.lineLength} 公里</div>
                                                <div className='indicator-value'>{listItem.passengerVolume} 万次</div>
                                                <div className='indicator-value'>{listItem.supplyVoltage} 伏</div>
                                                <div className='indicator-value multiple'>
                                                    <div className='indicator-value_item hidden'>hiden</div>
                                                    <div className='indicator-value_item borderTop'>{listItem.comprehensiveParameters.lineNumber}</div>
                                                    <div className='indicator-value_item'>{listItem.comprehensiveParameters.passengerSatisfaction}</div>
                                                    <div className='indicator-value_item'>{listItem.comprehensiveParameters.dailyPassengerVolume} 万次</div>
                                                    <div className='indicator-value_item'>{listItem.comprehensiveParameters.averageFare} 元</div>
                                                    <div className='indicator-value_item'>{listItem.comprehensiveParameters.plannedLineNumber}</div>
                                                    <div className='indicator-value_item'>{listItem.comprehensiveParameters.plannedOperatingMileage} 公里</div>
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </Spin>
                </div>
            </BorderBoxSeven>
        </Modal>
    )
}

export default CompareData
