import React, { FC, useState, useMemo, useEffect } from 'react';
import { appStore } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import Logo from '@/assets/img/logo.png';
import './index.scss';

interface IProps {
    onChange?: Function
    [key: string]: any
}

const TopMenu: FC<IProps> = (props) => {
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
        </div>
    )
}

export default TopMenu
