import React, { FC, useState, useMemo, useEffect, useRef } from 'react';
import { appStore, mapActionEnum } from '@/store/appStore';
import { observer } from 'mobx-react-lite';
import { dataVActionEnum } from '@/service/enum/dataVEnum';
import './index.scss';
import { message } from 'antd';

declare const BMapGL: any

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
    /** 百度地图ref */
    const BaiduMapRef = useRef<any>(null);

    /**
     * @function
     * @desc 定位本地
     */
    const locationLocal = (baiduMap: any): any => {
        return new Promise((resolve) => {
            let timer: NodeJS.Timer | null = null
            timer = setInterval(() => {
                const geolocation = new BMapGL.Geolocation();
                geolocation.getCurrentPosition((result: any) => {
                    if (result) {
                        resolve(result)
                        timer && clearInterval(timer);
                    }
                });
            });
        });
    }

    /**
     * @function
     * @desc 初始化地图
     */
    const initMap = () => {
        return new Promise(async (resolve) => {
            const map = new BMapGL.Map("MapID");
            BaiduMapRef.current = map;
            // const locationInfo = await locationLocal(map);
            // const { latitude, longitude } = locationInfo;
            // 初始化地图,设置中心点坐标和地图级别
            // https://api.map.baidu.com/lbsapi/getpoint/   专门获取
            map.centerAndZoom(new BMapGL.Point(121.563811, 31.208968), 19);
            /** 开启鼠标滚轮缩放 */
            map.enableScrollWheelZoom(true);
            /** 设置地图旋转角度 */
            map.setHeading(100);
            /** 设置地图的倾斜角度 */
            map.setTilt(73);
            /** 设置地图风格 */
            map.setMapStyleV2({     
                styleId: '51d49a37a8b7a64bffa194e32a7ca089'
            });

            map.addEventListener('tilesloaded', () => {
                message.destroy();
                resolve(true);
            });
        });
    }
    
    useEffect(() => {
        initMap().then(() => {
            setShowMap({
                show: true,
                time: Date.now()
            });
        });
    }, [])

    /**
     * @function
     * @desc 处理地图的操作
     */
    const handleAppMapAction = () => {
        const { action, payload } = appStore.mapAction;
        if (action === mapActionEnum.LOCATIONANDAREADRAW) {
            /** 定位以及绘制区域范围 */
            const { latitude, longitude, areaName } = payload;
            const map = BaiduMapRef.current;
            map.centerAndZoom(new BMapGL.Point(longitude, latitude), 19);
            /** 设置地图旋转角度 */
            map.setHeading(100);
            /** 设置地图的倾斜角度 */
            map.setTilt(73);

            // var styleOptions = {
            //     strokeColor:"red",    //边线颜色。
            //     fillColor:"red",      //填充颜色。当参数为空时，圆形将没有填充效果。
            //     strokeWeight: 3,       //边线的宽度，以像素为单位。
            //     strokeOpacity: 0.8,    //边线透明度，取值范围0 - 1。
            //     fillOpacity: 0.6,      //填充的透明度，取值范围0 - 1。
            //     strokeStyle: 'solid' //边线的样式，solid或dashed。
            // };

            const boundary = new BMapGL.Boundary();
            let pointArray: any[] = []
            map.clearOverlays();

            boundary.get(areaName, (res: any) => {
                const { boundaries } = res;
                const count = boundaries.length;
                for (let i = 0; i < count; i++) {
                    /** 建立多边形覆盖物 */
                    const ply = new BMapGL.Polygon(boundaries[i], {
                        strokeWeight: 2, 
                        strokeColor: "#ff0000",
                        fillOpacity: 0.3
                    });
                    map.addOverlay(ply);  //添加覆盖物
                    pointArray = pointArray.concat(ply.getPath());
                    map.setViewport(pointArray);
                }
            });
        }
    }

    useEffect(() => {
        if (showMap.show) {
            handleAppMapAction();
        } else {
            message.info('地图正在初始化中，请稍等片刻~');
        }
    }, [appStore.mapAction])

    return (
        <div className='MapContainer'>
            <div id="MapID" className={`${showMap.show ? 'showMap' : 'hideMap'}`}></div>
        </div>
    )
}

export default observer(MapContainer)
