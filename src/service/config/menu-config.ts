import { getUUId } from '@/utils/common';
import ABNORMALWARN_PNG from '@/assets/img/chart/ABNORMALWARN.png';
import CENTRALHEADING_PNG from '@/assets/img/chart/CENTRALHEADING.png';
import CENTRALHEADING_PNG_HOVER from '@/assets/img/chart/CENTRALHEADING-hover.png';
import LEFTSUBHEADING_PNG from '@/assets/img/chart/LEFTSUBHEADING.png';
import LEFTSUBHEADING_PNG_HOVER from '@/assets/img/chart/LEFTSUBHEADING-hover.png';
import RIGHTSUBHEADING_PNG from '@/assets/img/chart/RIGHTSUBHEADING.png';
import RIGHTSUBHEADING_PNG_HOVER from '@/assets/img/chart/RIGHTSUBHEADING-hover.png';
import DRIVERLOCATION_PNG from '@/assets/img/chart/DRIVERLOCATION.png';
import DRIVERTRAIN_PNG from '@/assets/img/chart/DRIVERTRAIN.png';
import EQUIPMENTSTATUS_PNG from '@/assets/img/chart/EQUIPMENTSTATUS.png';
import KPIINDICATORS_PNG from '@/assets/img/chart/KPIINDICATORS.png';
import LINEAVERAGE_PNG from '@/assets/img/chart/LINEAVERAGE.png';
import MILEAGERANK_PNG from '@/assets/img/chart/MILEAGERANK.png';
import MONTHMILEAGE_PNG from '@/assets/img/chart/MONTHMILEAGE.png';
import PATHSTATUS_PNG from '@/assets/img/chart/PATHSTATUS.png';
import RUNNINGCHART_PNG from '@/assets/img/chart/RUNNINGCHART.png';
import TODAYSTATICDATA_PNG from '@/assets/img/chart/TODAYSTATICDATA.png';
import WEATHER_PNG from '@/assets/img/chart/WEATHER.png';

/** 组件的枚举值 */
export enum menuEnum {
    /** 中央标题 */
    CENTRALHEADING = 'CENTRALHEADING',
    /** 左副标题 */
    LEFTSUBHEADING = 'LEFTSUBHEADING',
    /** 右副标题 */
    RIGHTSUBHEADING = 'RIGHTSUBHEADING',
    /** 今日运行图 */
    RUNNINGCHART = 'RUNNINGCHART',
    /** 设备状态 */
    EQUIPMENTSTATUS = 'EQUIPMENTSTATUS',
    /** 线路概况 */
    PATHSTATUS = 'PATHSTATUS',
    /** 考核指标 */
    KPIINDICATORS = 'KPIINDICATORS',
    /** 月·开行里程 */
    MONTHMILEAGE = 'MONTHMILEAGE',
    /** 今日 静态数据 */
    TODAYSTATICDATA = 'TODAYSTATICDATA',
    /** 异常警告 */
    ABNORMALWARN = 'ABNORMALWARN',
    /** 路线均值 */
    LINEAVERAGE = 'LINEAVERAGE',
    /** 司机开行里程排名 */
    MILEAGERANK = 'MILEAGERANK',
    /** 司机位置分布 */
    DRIVERLOCATION = 'DRIVERLOCATION',
    /** 天气 */
    WEATHER = 'WEATHER',
    /** 用车数/用人数 */
    DRIVERTRAIN = 'DRIVERTRAIN'
};

/** 设计器左侧菜单按钮配置 */
export const menuConfig: {
    [key: string]: {
        label: string
        value: menuEnum,
        show: boolean
        src: any,
        hoverSrc?: any
    }
} = {
    [menuEnum.CENTRALHEADING]: {
        label: '中央标题',
        value: menuEnum.CENTRALHEADING,
        show: true,
        src: CENTRALHEADING_PNG,
        hoverSrc: CENTRALHEADING_PNG_HOVER
    },
    [menuEnum.LEFTSUBHEADING]: {
        label: '左副标题',
        value: menuEnum.LEFTSUBHEADING,
        show: true,
        src: LEFTSUBHEADING_PNG,
        hoverSrc: LEFTSUBHEADING_PNG_HOVER
    },
    [menuEnum.RIGHTSUBHEADING]: {
        label: '右副标题',
        value: menuEnum.RIGHTSUBHEADING,
        show: true,
        src: RIGHTSUBHEADING_PNG,
        hoverSrc: RIGHTSUBHEADING_PNG_HOVER
    },
    [menuEnum.RUNNINGCHART]: {
        label: '今日运行图',
        value: menuEnum.RUNNINGCHART,
        show: true,
        src: RUNNINGCHART_PNG
    },
    [menuEnum.EQUIPMENTSTATUS]: {
        label: '设备状态',
        value: menuEnum.EQUIPMENTSTATUS,
        show: true,
        src: EQUIPMENTSTATUS_PNG
    },
    [menuEnum.PATHSTATUS]: {
        label: '线路概况',
        value: menuEnum.PATHSTATUS,
        show: true,
        src: PATHSTATUS_PNG
    },
    [menuEnum.KPIINDICATORS]: {
        label: '考核指标',
        value: menuEnum.KPIINDICATORS,
        show: true,
        src: KPIINDICATORS_PNG
    },
    [menuEnum.MONTHMILEAGE]: {
        label: '月·开行里程',
        value: menuEnum.MONTHMILEAGE,
        show: true,
        src: MONTHMILEAGE_PNG
    },
    [menuEnum.TODAYSTATICDATA]: {
        label: '今日数据',
        value: menuEnum.TODAYSTATICDATA,
        show: true,
        src: TODAYSTATICDATA_PNG
    },
    [menuEnum.ABNORMALWARN]: {
        label: '异常警告',
        value: menuEnum.ABNORMALWARN,
        show: true,
        src: ABNORMALWARN_PNG
    },
    [menuEnum.LINEAVERAGE]: {
        label: '路线均值',
        value: menuEnum.LINEAVERAGE,
        show: true,
        src: LINEAVERAGE_PNG
    },
    [menuEnum.MILEAGERANK]: {
        label: '司机开行里程排名',
        value: menuEnum.MILEAGERANK,
        show: true,
        src: MILEAGERANK_PNG
    },
    [menuEnum.DRIVERLOCATION]: {
        label: '司机位置分布',
        value: menuEnum.DRIVERLOCATION,
        show: true,
        src: DRIVERLOCATION_PNG
    },
    [menuEnum.WEATHER]: {
        label: '天气',
        value: menuEnum.WEATHER,
        show: true,
        src: WEATHER_PNG
    },
    [menuEnum.DRIVERTRAIN]: {
        label: '用车数/用人数',
        value: menuEnum.DRIVERTRAIN,
        show: true,
        src: DRIVERTRAIN_PNG
    },
};

export type ComponentPropsConfigType = {
    /** 组件的唯一标识 */
    uuid?: string
    /** 组件的类型标识 */
    componentValue: menuEnum
    /** 宽 */
    width: number
    /** 高 */
    height: number
    /** 定位 left */
    left: number
    /** 定位 top */
    top: number
    [key: string]: any
}

/**
 * @desc 组件对应的props参数
 */
export const getInitComponentProps = (componentName: menuEnum): ComponentPropsConfigType => {
    const templateData: {
        [key: string]: ComponentPropsConfigType
    } = {
        /** 【中央标题】【props默认配置】 */
        [menuEnum.CENTRALHEADING]: {
            uuid: getUUId(),
            componentValue: menuEnum.CENTRALHEADING,
            width: 400,
            height: 150,
            top: 200,
            left: 200,
            title: '智慧乘务数字系统',
            titleColor: '#fff',
        },
        /** 【左副标题】【props默认配置】 */
        [menuEnum.LEFTSUBHEADING]: {
            uuid: getUUId(),
            componentValue: menuEnum.LEFTSUBHEADING,
            width: 400,
            height: 150,
            top: 200,
            left: 200,
            title: '上海地铁第一运营有限公司',
            titleColor: '#fff',
        },
        /** 【右副标题】【props默认配置】 */
        [menuEnum.RIGHTSUBHEADING]: {
            uuid: getUUId(),
            componentValue: menuEnum.RIGHTSUBHEADING,
            width: 400,
            height: 150,
            top: 200,
            left: 200,
            titleColor: '#fff',
            iconColor: '#FFD45D',
        },
        /** 【今日运行图】【props默认配置】 */
        [menuEnum.RUNNINGCHART]: {
            uuid: getUUId(),
            componentValue: menuEnum.RUNNINGCHART,
            width: 400,
            height: 150,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            borderColor: '#0093b1'
        },
        /** 【设备状态】【props默认配置】 */
        [menuEnum.EQUIPMENTSTATUS]: {
            uuid: getUUId(),
            componentValue: menuEnum.EQUIPMENTSTATUS,
            width: 300,
            height: 180,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            borderColor: '#0093b1',
            tableHeadColor: '#fff'
        },
        /** 【线路概况】【props默认配置】 */
        [menuEnum.PATHSTATUS]: {
            uuid: getUUId(),
            componentValue: menuEnum.PATHSTATUS,
            width: 300,
            height: 180,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            indicatorColor: '#fff',
            indicatorValueColor: '#fff'
        },
        /** 【考核指标】【props默认配置】 */
        [menuEnum.KPIINDICATORS]: {
            uuid: getUUId(),
            componentValue: menuEnum.KPIINDICATORS,
            width: 750,
            height: 300,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            timeColor: '#FFD45D',
            indicatorColor: '#fff'
        },
        /** 【月·开行里程】【props默认配置】 */
        [menuEnum.MONTHMILEAGE]: {
            uuid: getUUId(),
            componentValue: menuEnum.MONTHMILEAGE,
            width: 500,
            height: 300,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            timeColor: '#FFD45D',
        },
        /** 【今日数据】【props默认配置】 */
        [menuEnum.TODAYSTATICDATA]: {
            uuid: getUUId(),
            componentValue: menuEnum.TODAYSTATICDATA,
            width: 600,
            height: 150,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            indicatorColor: '#fff',
            mileageTodayColor: '#e86a33',
            workTimeTodayColor: '#e8e47d',
            dutyLeftColor: '#ffa463', 
            dutyRighgtColor: '#92a0ec',
            trainLeftColor: '#d5251d', 
            trainRightColor: '#72d8c3',
            borderColor: '#0093b1',
        },
        /** 【异常警告】【props默认配置】 */
        [menuEnum.ABNORMALWARN]: {
            uuid: getUUId(),
            componentValue: menuEnum.ABNORMALWARN,
            width: 400,
            height: 250,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            borderColor: '#0093b1',
            firstGradeColor: '#d5251d',
            secondGradeColor: '#ffa463',
            thirdGradeColor: '#e8e47d'
        },
        /** 【路线均值】【props默认配置】 */
        [menuEnum.LINEAVERAGE]: {
            uuid: getUUId(),
            componentValue: menuEnum.LINEAVERAGE,
            width: 400,
            height: 350,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            btnSelectColor: '#e86a33',
            valueColor: '#fff'
        },
        /** 【单兵记录仪·实时画面】【props默认配置】 */
        [menuEnum.MILEAGERANK]: {
            uuid: getUUId(),
            componentValue: menuEnum.MILEAGERANK,
            width: 500,
            height: 350,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
            borderColor: '#0093b1'
        },
        /** 【司机位置分布】【props默认配置】 */
        [menuEnum.DRIVERLOCATION]: {
            uuid: getUUId(),
            componentValue: menuEnum.DRIVERLOCATION,
            width: 400,
            height: 300,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
        },
        /** 【天气组件】【props默认配置】 */
        [menuEnum.WEATHER]: {
            uuid: getUUId(),
            componentValue: menuEnum.WEATHER,
            width: 400,
            height: 110,
            top: 200,
            left: 200,
            backgroundColor: '#e86a33'
        },
        /** 【用车数/用人数】【props默认配置】  */
        [menuEnum.DRIVERTRAIN]: {
            uuid: getUUId(),
            componentValue: menuEnum.DRIVERTRAIN,
            width: 400,
            height: 300,
            top: 200,
            left: 200,
            titleColor: '#9fc4eb',
        },
    };

    return templateData[componentName];
}

export enum dragTransferEnum {
    /** 拖拽操作下的组件信息 */
    DRAGCOMPONENT = 'DRAGCOMPONENT'
}
