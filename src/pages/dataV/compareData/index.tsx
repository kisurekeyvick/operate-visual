import { Modal, Cascader, message } from 'antd';
import React, { FC, useState, useMemo, useEffect } from 'react';
import BorderBoxSeven from '@/components/border-box7';
import ChinaArea from '@/utils/chinaUtil/chinaArea.json';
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
    const [locationVal, setLocationVal] = useState<string[]>([]);
    const { source, payload } = props;

    /**
     * @function
     * @desc 切换地方
     * @param value 
     */
    const handleCascaderChange: any = (codeList: string[]) => {
        // if (codeList.length > 4) {
        //     message.error('最多选择4个区域')
        // } else {
        //     setLocationVal(codeList)
        // }

        setLocationVal(codeList)
    }

    const list = useMemo(() => {
        return locationVal.map((areaName) => {
            return {
                areaName,
                /** 运营里程 */
                operatingMileage: (Math.random() * 1000).toFixed(2),
                /** 路线长度 */
                lineLength: (Math.random() * 1000).toFixed(2),
                /** 客运量 */
                passengerVolume: (Math.random() * 1000).toFixed(2),
                /** 供电电压 */
                supplyVoltage: (Math.random() * 10).toFixed(2),
                /** 综合参数 */
                comprehensiveParameters: ''
            }
        })
    }, [locationVal])

    return (
        <Modal
            onCancel={() => props.onClose()}
            footer={null}
            open
            wrapClassName='CompareData-modal'
            width={750}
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
                        </div>
                    </div>

                    <div className='comparelist'>
                        <div className='comparelist-item indicator'>
                            <div className='indicator-item'>区域</div>
                            <div className='indicator-item'>运营里程</div>
                            <div className='indicator-item'>路线长度</div>
                            <div className='indicator-item'>客运量</div>
                            <div className='indicator-item'>供电电压</div>
                            <div className='indicator-item'>综合参数</div>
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
                                            <div className='indicator-value'>{listItem.comprehensiveParameters}</div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </BorderBoxSeven>
        </Modal>
    )
}

export default CompareData
