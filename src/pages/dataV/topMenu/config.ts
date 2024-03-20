import china from '@/utils/chinaUtil/china.json';
import { cloneDeep } from 'lodash';

export interface IOption {
    value: any
    label: string;
    children?: IOption[];
    [key: string]: any
}

const pointList: any = {
  shanghai: {
    point: {
      longitude: 121.475063,
      latitude: 31.229759
    },
    name: '上海市',
  },
  fenxianqu: {
    point: {
      longitude: 121.485699,
      latitude: 30.927156
    },
    name: '奉贤区',
  },
  pudongxingqu: {
    point: {
      longitude: 121.549514,
      latitude: 31.226794
    },
    name: '浦东新区',
  },
  jinganqu: {
    point: {
      longitude: 121.454366,
      latitude: 31.233711
    },
    name: '静安区',
  },
  xuhuiqu: {
    point: {
      longitude: 121.443442,
      latitude: 31.193686
    },
    name: '徐汇区',
  }
}

export const getPointsByArea = (code: string) => {
  return pointList[code];
}

export const getOptions = (): IOption[] => {
  return cloneDeep(china).features.map(item => {
    return {
      value: item.id,
      label: item.properties.name,
      info: item,
      children: []
    }
  })

  
  // return [
  //   {
  //     value: 'shanghai',
  //     label: '上海市',
  //     children: [
  //       {
  //         value: 'fenxianqu',
  //         label: '奉贤区',
  //       },
  //       {
  //         value: 'pudongxingqu',
  //         label: '浦东新区',
  //       },
  //       {
  //         value: 'jinganqu',
  //         label: '静安区',
  //       },
  //       {
  //         value: 'xuhuiqu',
  //         label: '徐汇区',
  //       },
  //     ],
  //   },
  // ]
}