import type { MenuProps } from 'antd';
import { storageEnum } from '@/service/enum/storageEnum';
import { Storage } from '@/utils/storage';
import { pick } from 'lodash';

interface RouteListItem {
    path: string
    component: string
    label: string
    roles?: string[]
    icon?: React.ReactNode
    routes: RouteListItem[]
    [key: string]: any
}

interface FormatItemType {
    key: string
    label: string
    children?: FormatItemType[]
    showMenu: boolean
    roles?: string[]
    icon?: React.ReactNode
}

/**
 * @function
 * @desc 获取菜单按钮
 *      注意：最外层被打上showMenu为false之后，其children数据将会被提升
 * @param routeList 
 * @returns 
 */
export const getMenuItems = (routeList: RouteListItem[]): MenuProps['items'] => {
    const { roles } = Storage.get(storageEnum.USERINFO);

    const loopRouteNode = (routeItem: RouteListItem): FormatItemType | null => {
        const result = {
            ...pick(routeItem, ['path', 'label', 'showMenu', 'icon', 'roles']),
            key: routeItem.path,
        }

        if (Array.isArray(routeItem.roles) && routeItem.roles.length > 0) {
            const canShow = routeItem.roles.some(roleItem => (roles as string[]).includes(roleItem));
            if (!canShow) {
                return null;
            }
        }

        if (Array.isArray(routeItem.routes)) {
            Object.assign(result, {
                children: routeItem.routes.map(innerRouteItem => loopRouteNode(innerRouteItem)).filter(i => i).filter(innerRouteItem=> {
                    if (Array.isArray(innerRouteItem!.roles) && innerRouteItem!.roles.length > 0) {
                        return innerRouteItem!.roles.some(roleItem => (roles as string[]).includes(roleItem));
                    }

                    return true;
                })
            })
        }

        return result;
    }

    const formatList = routeList.map(routeItem => loopRouteNode(routeItem)).filter(i => i) as FormatItemType[];

    return formatList.reduce((pre: FormatItemType[], cur: FormatItemType) => {
        if (!cur.showMenu && cur.children) {
            /** 如果隐藏，则不展示当前的菜单按钮，将children提升 */
            const list: any = cur.children || [];
            pre.push(...list);
        } else {
            pre.push(cur);
        }
        
        return pre;
    }, []);
}