import { useRequest, IRequestParmas, IBlobParams } from '@/service/http';
import Env from '@/api/env';

/** 默认配置 */
const defaultParams = {
    lineCode: 10
}

export const api = {
    /** 【用户】 获取验证码 */
    getLoginCode: (params: Partial<IRequestParmas> = {}) => {
        Object.assign(params, {
            url: `/prod-api/code`,
            method: 'GET'
        });
        return useRequest(params);
    },
    /** 【用户】 登录 */
    postLogin: (params: Partial<IRequestParmas> = {}) => {
        Object.assign(params, {
            url: `/prod-api/auth/login`,
            method: 'POST',
            data: {
                ...params
            }
        });
        return useRequest(params);
    },
    /** 【用户】 获取用户信息 */
    getUserInfo: (params: Partial<IRequestParmas> = {}) => {
        Object.assign(params, {
            url: `/prod-api/system/user/getInfo`,
            method: 'GET'
        });
        return useRequest(params);
    },
    /** 【站厅层】【消息】 */
    getFasMessageList: (params: Partial<IRequestParmas> = {}) => {
        // return new Promise((resolve) => {
        //     resolve({
        //         code: 0,
        //         data: [
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //             { title: '将军', time: Date.now(), controlName: '屏蔽门', description: '下行线 安全回路状态 关闭锁紧' },
        //         ]
        //     })
        // })
        Object.assign(params, {
            url: `/fas-api/getNoticeItemList`,
            method: 'GET'
        });
        return useRequest(params);
    },
    /** 【站厅层】【获取设备状态】 */
    getDeviceStatus: (params: Partial<IRequestParmas> = {}) => {
        Object.assign(params, {
            url: `/fas-api/getDeviceStatus`,
            method: 'GET'
        });
        return useRequest(params);
    },
    /** 【站厅层】【操作设备控制继电器】 */
    getControlRelay: (params: Partial<IRequestParmas> = {}) => {
        Object.assign(params, {
            url: `/fas-api/controlRelay`,
            method: 'POST',
        });
        return useRequest(params);
    },
};

// export const weatherApi = {
//     loadCityInfo: (params: Partial<IRequestParmas> = {}) => {
//         params.data = {...params.data, key: Env.weatherKey};
//         Object.assign(params, {
//             url: `/geoapi/v2/city/lookup`,
//             method: 'GET',
//             isThirdRequest: true,
//         });
//         return useRequest(params);
//     },
//     loadWeatherInfo: (params: Partial<IRequestParmas> = {}) => {
//         params.data = {...params.data, key: Env.weatherKey};
//         Object.assign(params, {
//             url: `/devapi/v7/weather/3d`,
//             method: 'GET',
//             isThirdRequest: true
//         });
//         return useRequest(params);
//     }
// }


