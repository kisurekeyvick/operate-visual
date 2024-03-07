import React, { FC, useState, useMemo, useEffect } from 'react';
import { appStore } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import { Divider, Cascader } from 'antd';
import Logo from '@/assets/img/logo.png';
import { getOptions } from './config';
import type { IOption } from './config';
import './index.scss';

interface IProps {
    onChange?: Function
    [key: string]: any
}

const TopMenu: FC<IProps> = (props) => {
    const [options, setOptions] = useState<IOption[]>([])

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
     * @desc 切换地方
     * @param value 
     */
    const handleCascaderChange = (value: (string | number)[]) => {
        if (value && Array.isArray(value) && value.length > 0) {
            props.onChange && props.onChange(value);
        }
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
                    onChange={handleCascaderChange} 
                    changeOnSelect
                    expandTrigger="hover"
                    placeholder="请选择" 
                />
            </div>
        </div>
    )
}

export default TopMenu
