import React, { FC, useState, useMemo, useEffect } from 'react';
import { appStore, mapActionEnum, compareRegionsActionEnum } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import { Divider, Cascader } from 'antd';
import Logo from '@/assets/img/logo.png';
import { getOptions, getPointsByArea } from './config';
import type { IOption } from './config';
import './index.scss';
import { cloneDeep } from 'lodash';

interface IProps {
    onChange?: Function
    [key: string]: any
}

const TopMenu: FC<IProps> = (props) => {
    const [options, setOptions] = useState<IOption[]>([])
    const [locationVal, setLocationVal] = useState<any>(undefined);

    /**
     * @function
     * @desc 加载数据
     */
    const loadData = () => {
        const value = getOptions();
        setOptions(value)
    }

    /**
     * @function
     * @desc 弹窗展示比较的数据
     */
    const handleShowCompare = () => {
        appStore.setCompareRegionsAction({
            action: compareRegionsActionEnum.SHOWCOMPARE,
            payload: {}
        })
    }

    /**
     * @function
     * @desc 切换地方
     * @param value 
     */
    const handleCascaderChange = (code: string[]) => {
        appStore.setCompareRegions([]);

        if (!code) {
            appStore.setMapPayload({
                action: mapActionEnum.LOCATIONANDAREADRAW,
                payload: {
                    value: undefined,
                    areaName: ''
                }
            });
        } else {
            const value = options.filter(item => item.value === code[0])
            if (value && Array.isArray(value) && value.length > 0) {
                props.onChange && props.onChange(value);
                // const areaInfo = getPointsByArea(value[value.length - 1]);
                // const { latitude, longitude } = areaInfo.point;
                appStore.setMapPayload({
                    action: mapActionEnum.LOCATIONANDAREADRAW,
                    payload: {
                        value: cloneDeep(value[0].info),
                        areaName: value[0].info.properties.name
                    }
                });
            }
        }

        setLocationVal(code)
    }

    useEffect(() => {
        loadData();
    }, [])

    return (
        <div className='TopMenu'>
            <div className='TopMenu-logo'>
                <img src={Logo} alt='logo' />
            </div>
            <div className="TopMenu-title">
                <div className="TopMenu-title_cn">
                    <span className="titleCn-main">智慧城市</span>
                    <span className="titleCn-subMain">数字中心</span>
                </div>
                <div className="TopMenu-title_en"> Smart City Digital Center </div>
            </div>
            <div className='TopMenu-divider'>
                <Divider type="vertical" />
            </div>
            <div className='TopMenu-mapSelect'>
                <Cascader 
                    className='TopMenu-mapSelect_control'
                    options={options} 
                    value={locationVal}
                    onChange={handleCascaderChange} 
                    changeOnSelect
                    allowClear
                    expandTrigger="hover"
                    placeholder="请选择" 
                />
            </div>
            {
                appStore.compareRegions.length > 1 && (
                    <>
                        <div className='TopMenu-divider'>
                            <Divider type="vertical" />
                        </div>
                        <div 
                            className='TopMenu-compare'
                            onClick={handleShowCompare}
                        >
                            <span>区域比较</span>
                        </div>
                    </>
                )
            }
        </div>
    )
}

export default observer(TopMenu)
