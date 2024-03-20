import { Modal } from 'antd';
import React, { FC, useState, useMemo, useEffect } from 'react';
import BorderBoxSeven from '@/components/border-box7';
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
    const { source, payload } = props;
    const list = useMemo(() => {
        console.log('source', source)
        return appStore.compareRegions.map((areaName) => {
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
    }, [source])

    return (
        <Modal
            onCancel={() => props.onClose()}
            footer={null}
            open
            wrapClassName='CompareData-modal'
            width={750}
        >
            <BorderBoxSeven>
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
            </BorderBoxSeven>
        </Modal>
    )
}

export default CompareData
