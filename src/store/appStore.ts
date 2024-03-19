import { makeAutoObservable, runInAction } from 'mobx';
import Storage from '@/utils/storage';
import { menuEnum } from '@/service/config/menu-config';
import type { ComponentPropsConfigType } from '@/service/config/menu-config';
import { storageEnum } from '@/service/enum/storageEnum';
import { cloneDeep } from 'lodash';
import { message } from 'antd';

type CanvasActionType = {
    payload: {
        [key: string]: any
    } | null
    action: canvasActionEnum | ''
    time: number
    uuid?: string
}

type PanelActionType = {
    payload: ComponentPropsConfigType | null
    time: number
    action: panelActionEnum | ''
}

export enum canvasActionEnum {
    /** 双击添加组件 */
    DBCLICKMENUADDCONTENT = 'DBCLICKMENUADDCONTENT',
    /** 删除组件 */
    DELETECOMPONENT = 'DELETECOMPONENT',
    /** 发送组件的配置 */
    UPDATECOMPONENTCONFIG = 'UPDATECOMPONENTCONFIG',
    /** ↑↓←→ 键盘操作事件 */
    KEYBOARDARROWMOVE = 'KEYBOARDARROWMOVE',
    /** 刷新操作，刷新canvas画布数据 */
    REFRESHCANVAS = 'REFRESHCANVAS',
    /** 发布大屏主题 */
    PUBLISHTHEME = 'PUBLISHTHEME',
    /** 大屏预览效果 */
    MONITORPREVIEW = 'MONITORPREVIEW',
    /** 退出预览继续编辑 */
    BACKTODESIGNER = 'BACKTODESIGNER'
}

export enum panelActionEnum {
    /** 展示组件的配置 */
    SHOWCOMPONENTCONFIG = 'SHOWCOMPONENTCONFIG',
}

export type GlobalCanvasCFGType = {
    movePX: number
    canvasHeight: number | null
    canvasWidth: number | null
    [key: string]: any
}

export type MomitorDataType = {
    componentList: any[]
    global: Partial<GlobalCanvasCFGType>
    [key: string]: any
}

export enum mapActionEnum {
    /** 定位以及画圈 */
    LOCATIONANDAREADRAW = 'LOCATIONANDAREADRAW'
}

export type MapActionType = {
    action: mapActionEnum | ''
    payload: any
    [key: string]: any
}

export enum compareRegionsActionEnum {
    SHOWCOMPARE = 'SHOWCOMPARE'
}

export type CompareRegionsActionType = {
    action: compareRegionsActionEnum | ''
    payload: any
    [key: string]: any
}

export const appStore = makeAutoObservable<{
    canvasAction: CanvasActionType
    setCanvasAction: (action: CanvasActionType) => void
    token: string
    setToken: (token: string) => void
    themeId: string
    setThemeId: (id: string) => void
    panelAction: PanelActionType
    setPanelAction: (action: PanelActionType) => void
    initPanelAction: () => void
    gloablCanvasConfig: GlobalCanvasCFGType
    setGloablCanvasConfig: (config: Partial<GlobalCanvasCFGType>) => void
    initGloablCanvasConfig: () => void
    loading: boolean
    setGlobalLoading: (loading: boolean) => void
    momitorData: MomitorDataType | null
    setMomitorData: (momitorData: MomitorDataType) => void
    mapAction: MapActionType
    setMapPayload: (payload: Partial<MapActionType>) => void
    compareRegions: string[]
    setCompareRegions: (regions: string[]) => void
    compareRegionsAction: CompareRegionsActionType
    setCompareRegionsAction: (payload: Partial<CompareRegionsActionType>) => void
}>({
    /** 画布的操作 */
    canvasAction: {
        payload: null,
        action: '',
        time: 0
    },
    /** 更新画布操作 */
    setCanvasAction(action) {
        this.canvasAction = cloneDeep(action);
        if (action.action === 'UPDATECOMPONENTCONFIG') {
            message.success('组件配置更新成功！');
        }
    },
    /** token */
    token: Storage.get(storageEnum.TOKEN) || '',
    /** 更新token */
    setToken(token: string) {
        this.token = token;
        Storage.set(storageEnum.TOKEN, token);
    },
    /** 主题 */
    themeId: Storage.get(storageEnum.THEMEID) || '',
    /** 更新主题id */
    setThemeId(themeId: string) {
        this.themeId = themeId;
        Storage.set(storageEnum.THEMEID, themeId);
    },
    /** panel操作 */
    panelAction: {
        payload: null,
        action: '',
        time: 0,
    },
    /** 更新panel操作 */
    setPanelAction(action) {
        this.panelAction = cloneDeep(action);
        console.log('更新的内容', this.panelAction)
    },
    /** 初始化pancel操作 */
    initPanelAction() {
        this.panelAction = {
            payload: null,
            action: '',
            time: 0,
        };
    },
    /** canvas全局配置 */
    gloablCanvasConfig: {
        /** ↑↓←→ 键盘操作事件 按下一次，移动距离(单位px) */
        movePX: 2,
        canvasHeight: 961,
        canvasWidth: 1920
    },
    /** 设置canvas全局配置 */
    setGloablCanvasConfig(config) {
        this.gloablCanvasConfig = {
            ...this.gloablCanvasConfig,
            ...config
        };
    },
    /** 初始化canvas全局配置 */
    initGloablCanvasConfig() {
        this.gloablCanvasConfig = {
            movePX: 2,
            /**
             * 初始化最小宽高
             */
            canvasHeight: 1396,
            canvasWidth: 873
        };
    },
    /** 全局加载 */
    loading: false,
    setGlobalLoading(loading: boolean) {
        this.loading = loading;
    },
    /** 预览配置数据 */
    momitorData: null,
    setMomitorData(momitorData) {
        this.momitorData = momitorData;
    },
    /** 百度地图 */
    mapAction: {
        action: '',
        payload: null
    },
    setMapPayload(payload: any) {
        this.mapAction = payload;
    },
    /** 比较区域数据 */
    compareRegions: [],
    setCompareRegions(regions: string[]) {
        this.compareRegions = [...regions];
    },
    /** 比较区域数据事件 */
    compareRegionsAction: {
        action: '',
        payload: null
    },
    setCompareRegionsAction(payload: any) {
        this.compareRegionsAction = payload;
    },
});