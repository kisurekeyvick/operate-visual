import { cloneDeep } from "lodash";
import china from '@/utils/chinaUtil/china.json';

//城市经纬度
export const scatterGeo: any = {
    "青岛":[120.33,36.07],
    "上海":[121.48,31.22],
    "厦门":[118.1,24.46],
    "福州":[119.3,26.08],
    "宁波":[121.56,29.86],
    "东莞":[113.75,23.04],
    "南宁":[108.33,22.84],
    "广州":[113.23,23.16],
    "太原":[112.53,37.87],
    "昆明":[102.73,25.04],
    "深圳":[114.07,22.62],
    "大连":[121.62,38.92],
    "沈阳":[123.38,41.8],
    "苏州":[120.62,31.32],
    "长春":[125.35,43.88],
    "南昌":[115.89,28.68],
    "呼和浩特":[111.65,40.82],
    "成都":[104.06,30.67],
    "西安":[108.95,34.27],
    "常州":[119.95,31.79],
    "重庆":[106.54,29.59],
    "南京":[118.78,32.04],
    "贵阳":[106.71,26.57],
    "无锡":[120.29,31.59],
    "北京":[116.46,39.92],
    "徐州":[117.2,34.26],
    "乌鲁木齐":[87.68,43.77],
    "杭州":[120.19,30.26],
    "济南":[117,36.65],
    "温州":[120.65,28.01],
    "兰州":[103.73,36.03],
    "天津":[117.2,39.13],
    "郑州":[113.65,34.76],
    "哈尔滨":[126.63,45.75],
    "洛阳":[112.44,34.7],
    "石家庄":[114.48,38.03],
    "长沙":[113,28.21],
    "合肥":[117.27,31.86],
    "武汉":[114.31,30.52],
    "香港":[114.22,22.22],
    "澳门":[113.57,22.16],
    "台北":[121.30,25.03],
    "桃园":[121.30,24.97],
    "高雄":[120.28,22.62],
    "台中":[120.68,24.14],
    "佛山":[113.11,23.05],
    "芜湖":[118.54,31.16],
    "绍兴":[120.58,30.03],
    "南通":[120.88,31.98]
};

//城市数据
export const scatterVal = [
    {name: "北京", value: 1373.88},
    {name: "上海", value: 1339.70},
    {name: "香港", value: 1235.13},
    {name: "广州", value: 1156.94},
    {name: "深圳", value: 1024.00},
    {name: "成都", value: 777.61},
    {name: "西安", value: 469.00},
    {name: "武汉", value: 521.45},
    {name: "台北", value: 432.92},
    {name: "南京", value: 421.90},
    {name: "重庆", value: 508.10},
    {name: "杭州", value: 507.40},
    {name: "长沙", value: 374.16},
    {name: "郑州", value: 357.81},
    {name: "天津", value: 223.18},
    {name: "苏州", value: 304.10},
    {name: "沈阳", value: 210.58},
    {name: "南昌", value: 268.26},
    {name: "南宁", value: 176.87},
    {name: "合肥", value: 253.22},
    {name: "青岛", value: 224.43},
    {name: "宁波", value: 187.90},
    {name: "厦门", value: 94.42},
    {name: "长春", value: 93.80},
    {name: "昆明", value: 126.04},
    {name: "大连", value: 125.82},
    {name: "无锡", value: 102.06},
    {name: "高雄", value: 56.69},
    {name: "福州", value: 134.34},
    {name: "石家庄", value: 295.78},
    {name: "哈尔滨", value: 122.28},
    {name: "贵阳", value: 92.54},
    {name: "济南", value: 59.71},
    {name: "兰州", value: 64.12},
    {name: "东莞", value: 30.03},
    {name: "徐州", value: 61.79},
    {name: "洛阳", value: 51.50},
    {name: "常州", value: 33.98},
    {name: "呼和浩特", value: 72.44},
    {name: "太原", value: 21.61},
    {name: "温州", value: 43.83},
    {name: "桃园", value: 14.36},
    {name: "乌鲁木齐", value: 16.20},
    {name: "台中", value: 6.18},
    {name: "澳门", value: 4.87},
    {name: "佛山", value: 39.62},
    {name: "芜湖", value: 21.07},
    {name: "绍兴", value: 25.65},
    {name: "南通", value: 24.00}
];

// 数据转换，转换后的格式：[{name: 'cityName', value: [lng, lat, val]}, {...}]
export const convertScatterData = (data: any): any => {
    let res = [];
    const theScatterGeo = cloneDeep(scatterGeo);
    for(let i=0;i<data.length;i++) {
        let geoCoord = theScatterGeo[data[i].name];
        if(geoCoord) {
            res.push({
                name: data[i].name,
                value: geoCoord.concat(data[i].value)
            });
        }
    }
    return res;
}

export const buildChartData = (config: any = {
    regions: [],
    zoom: 1.23
}) => {
    const { regions, zoom, center } = config
    const data = convertScatterData(cloneDeep(scatterVal))
    const randomVal = {
        title: {
            //text: '已开通地铁城市概览',
            x: 'center',
            textStyle: {
                color: '#fff'
            }
        },
        // legend: {
        //     data: ['Metro City'], //与series的name属性对应
        //     orient: 'vertical',
        //     y: 'bottom',
        //     x: 'right',
        //     textStyle: {
        //         color: '#fff'
        //     }
        // },
        tooltip: {
            trigger: 'item',
            formatter: function(params: any) {
                return params.name + '(最高客流) : ' + params.value[2] + '万';
            }
        },
        visualMap: {
            min: 0,
            max: 1000,
            calculable: true,
            inRange: {
                color: ['#50a3ba', '#eac736', '#d94e5d']
            },
            textStyle: {
                color: '#fff'
            },
            y: 'bottom',
            x: '25%',
        },
        geo: {
            map: 'china',
            roam: true, //开启鼠标缩放和漫游
            zoom, //地图缩放级别
            selectedMode: false, //选中模式：single | multiple
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            ...center && {
                center
            },
            layoutCenter: ['50%', '50%'], //设置后left/right/top/bottom等属性无效
            layoutSize: '100%',
            label: {
                emphasis: {
                    show: false
                }
            },
            itemStyle: {
                normal: {
                    /** 地区默认颜色 */
                    areaColor: '#101f32',
                    /** 边框描绘 */
                    borderWidth: 1.1,
                    /** 片区边框颜色 */
                    borderColor: '#43d0d6'
                },
                /** 高亮状态下的多边形和标签样式 */
                emphasis: {
                    /** 高亮区域背景颜色 */
                    areaColor: '#069',
                    shadowBlur: 20,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            },
            regions,
        },
        series: [{
            name: 'Metro City',
            type: 'scatter',
            coordinateSystem: 'geo',
            symbolSize: 10,
            label: {
                normal: {
                    show: false
                },
                emphasis: {
                    show: false
                }
            },
            itemStyle: {
                emphasis: {
                    borderColor: '#fff',
                    borderWidth: 1
                }
            },
            data: data
        }]
    }

    return randomVal
}

/**
 * @function
 * @desc 获取区域信息
 * @param name 
 * @returns 
 */
export const getRegionInfo = (name: string) => {
    return china.features.find(item => item.properties.name === name)
}