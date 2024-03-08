import React, { FC, useState, useMemo, useEffect } from 'react';
import { appStore } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import { dataVActionEnum } from '@/service/enum/dataVEnum';
import './index.scss';

interface IProps {
    payload?: {
        action: dataVActionEnum | ''
        [key: string]: any
    }
    [key: string]: any
}

const MapContainer: FC<IProps> = (props) => {
    const [showMap, setShowMap] = useState<{
        show: boolean
        time: number
    }>({
        show: false,
        time: 0
    })
    /**
     * @function
     * @desc 初始化地图
     */
    const initMap = () => {
        return new Promise((resolve) => {
            //@ts-ignore
            const map = new BMapGL.Map("MapID");
            console.log('map', map)
            //@ts-ignore
            map.centerAndZoom(new BMapGL.Point(116.280190, 40.049191), 19);  // 初始化地图,设置中心点坐标和地图级别
            map.enableScrollWheelZoom(true);     //开启鼠标滚轮缩放
            map.setHeading(100);
            map.setTilt(73);
            /** 设置地图风格 */
            map.setMapStyleV2({     
                styleId: '51d49a37a8b7a64bffa194e32a7ca089'
            });

            resolve(true);
        });
    }
    
    useEffect(() => {
        initMap().then(() => {
            setTimeout(() => {
                setShowMap({
                    show: true,
                    time: Date.now()
                })
            }, 2000)
        });
    }, [])

    return (
        <div className='MapContainer'>
            <div id="MapID" className={`${showMap.show ? 'showMap' : 'hideMap'}`}></div>
        </div>
    )
}

export default observer(MapContainer)
