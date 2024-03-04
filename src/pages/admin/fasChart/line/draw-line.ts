import * as d3 from 'd3';
import { G, Path, SVG } from '@svgdotjs/svg.js';
import { manualAlarmSVGPath, smokeFireSVGPath } from '@/pages/admin/fasChart/line/config';
export interface IDrawLine {
    svgId: string
    polylineList?: Array<{
        class: string
        points: string
        id: string
    }>
    lineList?: Array<{
        class: string
        x1: string
        x2: string
        y1: string
        y2: string
        id: string
    }>
    rectList?: Array<{
        class: string
        x: string
        y: string
        width: string
        height: string
        id: string
    }>
    pathList?: Array<{
        class: string
        d: string
        transform: string
        id: string
    }>
    textList?: Array<{
        class: string
        text: string
        transform: string
        id: string
    }>
    defsStyle: string
    svgStaticData: Array<{
        tagName: 'rect' | 'polyline' | 'line' | 'path' | 'text',
        [key: string]: any
    }>
}

type ID3Selection = d3.Selection<any, unknown, HTMLElement, any>;

export class D3DrawLine {
    /** 根节点 */
    rootGroup: ID3Selection | null;
    svgRoot: d3.Selection<any, unknown, HTMLElement, any>;
    svgStaticData: IDrawLine['svgStaticData'];
    defsStyle: IDrawLine['defsStyle'];
    svgId: string

    zoom: d3.ZoomBehavior<Element, unknown> | null = null;
    zoomEvent: d3.Selection<any, unknown, HTMLElement, any> | null = null;

    /** 整体放大比例 */
    coordScale = 1;
    /** X 轴缩小比例 */
    coordScaleX = 1;
    /** 伸缩比例 */
    scaleInfo = {
        /** 放大缩小几倍 */
        scale: 1,
        /** X轴偏移量 */
        offsetX: 0,
        /** y轴偏移量 */
        offsetY: 0,
    };

    constructor({
        svgId,
        svgStaticData,
        defsStyle
    }: IDrawLine) {
        this.svgId = svgId;
        /** 根部svg */
        this.svgRoot = d3.select(svgId);
        this.svgStaticData = svgStaticData;
        this.defsStyle = defsStyle;
        this.rootGroup = null;

        this.drawSvgGroup();
        this.initZoomEvent();
    }

    /**
     * @function
     * @desc 配置并返回缩放事件
     * @returns
     */
    initZoomEvent = () => {
        /** 配置缩放事件 */
        const zoom = d3
        .zoom()
        .scaleExtent([0.2, 10])
        .on("zoom", (event) => {
            /** 缩放的关键 */
            this.rootGroup!.attr("transform", event.transform);
        });

        this.zoom = zoom;
        this.zoomEvent = this.rootGroup!.call(this.zoom);
        /** 适配全屏 */
        const { offsetX, offsetY, scale } = this.toFillFullScreen();
        
        Object.assign(this.scaleInfo, {
            scale: scale,
            offsetX: offsetX,
            offsetY: offsetY,
        });

        this.zoomEvent
        .transition()
        .duration(0)
        .call(
            zoom.transform,
            d3.zoomIdentity.translate(offsetX, offsetY).scale(scale)
        );

        return this.zoomEvent;
    };

    /**
     * @function
     * @desc 界面重新适配全屏
     */
    pageReAdapter = () => {
        /** 适配全屏 */
        const { scale } = this.toFillFullScreen();

        this.zoomEvent!.transition()
        .duration(400)
        .call(
            this.zoom!.transform,
            d3.zoomIdentity.translate(0, 0).scale(scale)
        );
    };

    /**
     * @function
     * @desc 适配全屏
     * rate代表：宽度/高度
     */
    toFillFullScreen = () => {
        /** 真实情况下的内容信息 */
        const defaultScaleInfo = {
            scale: 1, //默认缩放1
            /** 缩放比例为1下，正常比svg外壳容器小多少 */
            XDistance: 0,
            YDistance: -112,
            /** 如果没有超过该数值，则不做X轴偏移 */
            offsetXVal: 0,
        };

        /** svg外壳宽度 */
        const rootSvgHeight = this.svgRoot.node().getBoundingClientRect().height;
        const rootSvgWidth = this.svgRoot.node().getBoundingClientRect().width;
        const rootSvgX = this.svgRoot.node().getBoundingClientRect().x;
        const rootSvgY = this.svgRoot.node().getBoundingClientRect().y;
    

        /** svg真实内容宽度 */
        const metroHeight = this.rootGroup!.node().getBoundingClientRect().height + defaultScaleInfo.YDistance;
        const metroWidth = this.rootGroup!.node().getBoundingClientRect().width;
        const metroX = this.rootGroup!.node().getBoundingClientRect().x;
        const metroY = this.rootGroup!.node().getBoundingClientRect().y;


        // translate(-599.4831932568641,-402.19417827435063) scale(1.3195079107728944)

        /** 缩放比例 */
        let scale = 1;
        // if (metroWidth > rootSvgWidth) {
        //     /** 如果真实宽度 比 外壳宽度大，次数内容溢出了，需要进行缩放 */
        //     /** 可能存在： 外壳宽度大 比 真实宽度 要打， 那么需要进行方法*/
        //     scale = (rootSvgWidth - defaultScaleInfo.XDistance) / metroWidth;
        // }
    
        // /** 此时宽度是绝对小于rootSvgWidth的 */
        // const templateHeight = scale * metroHeight;
        // const preScale = scale;
        // /** 缩小比例后,Y轴坐标依旧偏高 */
        // if (templateHeight + defaultScaleInfo.YDistance > rootSvgHeight) {
        //     const newScale =
        //     (rootSvgHeight - defaultScaleInfo.YDistance) / metroHeight;
        //     /** 取最小值 */
        //     scale = Math.min(preScale, newScale);
        // }
        if (metroHeight < rootSvgHeight) {
            /** 内容比壳子小，则需要方法 */
            // scale = rootSvgHeight / metroHeight;
            // debugger
        }
    
        /** 计算X轴偏移量 */
        const offsetX = (rootSvgX - metroX) * scale + (rootSvgWidth - metroWidth * scale) / 2;
        /** 往Y偏向 */
        const offsetY = (rootSvgY - metroY + defaultScaleInfo.YDistance) * scale;

        console.log( {
            offsetX: offsetX,
            offsetY: offsetY,
            scale: scale,
        });
        
        return {
            offsetX: offsetX,
            offsetY: offsetY,
            scale: scale,
        };
    }

    drawSvgGroup = () => {
        d3.select('#g-fas-group').remove()
        this.rootGroup = this.svgRoot.append('g').attr('id', 'g-fas-group');
        this.rootGroup.append('defs').append('style').html(this.defsStyle);

        this.svgStaticData.forEach(configDom => {
            if (configDom.tagName === 'line') {
                this.rootGroup!.append('line')
                    .attr('class', configDom.class)
                    .attr('x1', configDom.x1)
                    .attr('y1', configDom.y1)
                    .attr('x2', configDom.x2)
                    .attr('y2', configDom.y2)
                    .attr('id', configDom.id)
            } else if (configDom.tagName === 'path') {
                this.rootGroup!.append('path')
                    .attr('class', configDom.class)
                    .attr('d', configDom.d)
                    .attr('transform', configDom.transform)
                    .attr('id', configDom.id)
            } else if (configDom.tagName === 'polyline') {
                this.rootGroup!.append('polyline')
                    .attr('class', configDom.class)
                    .attr('points', configDom.points)
                    .attr('id', configDom.id)
            } else if (configDom.tagName === 'rect') {
                this.rootGroup!.append('rect')
                    .attr('class', configDom.class)
                    .attr('x', configDom.x)
                    .attr('y', configDom.y)
                    .attr('width', configDom.width)
                    .attr('height', configDom.height)
                    .attr('id', configDom.id)
                    .attr('fill', '#151628')
            } else if (configDom.tagName === 'text') {
                this.rootGroup!.append('text')
                    .attr('class', configDom.class)
                    .attr('transform', configDom.transform)
                    .attr('id', configDom.id)
                    .html(configDom.text)
            }
        });

        this.drawWarnSvgGroup([]);
    }

    /**
     * @function
     * @desc 绘制警告图表
     */
    drawWarnSvgGroup = (list: Array<{
        useSVG: 'smokeFireSVGPath' | 'manualAlarmSVGPath'
        color: string
        x: number
        y: number
    }>) => {
        d3.select('#warnGroup').remove();
        /** 创建组 */
        const group = SVG().group().attr('id', 'warnGroup');
        
        list.forEach(item => {
            const useSVG = item.useSVG === 'manualAlarmSVGPath' ? manualAlarmSVGPath : smokeFireSVGPath;
            const svgItem = SVG().path(useSVG).fill(item.color).center(item.x, item.y).scale(0.05);
            group.add(svgItem);
        });
        
        // /** 【一号出入口】【烟雾传感器】 */
        // const firstPath = SVG().path(smokeFireSVGPath).fill('red').center(352.07, 870).scale(0.05);
        // group.add(firstPath);
        // /** 【二号出入口】【烟雾传感器】 */
        // const secondPath = SVG().path(smokeFireSVGPath).fill('red').center(228.2, 1400).scale(0.05);
        // group.add(secondPath);
        // /** 【二号出入口】【手动报警】 */
        // const secondSmokePath = SVG().path(manualAlarmSVGPath).fill('#fff').center(350, 1500).scale(0.05);
        // group.add(secondSmokePath);
        // /** 【三号出入口】【烟雾传感器】 */
        // const thirdSmokePath = SVG().path(smokeFireSVGPath).fill('red').center(2600, 870).scale(0.05);
        // group.add(thirdSmokePath);
        // /** 【三号出入口】【手动报警】 */
        // const thirdWarnPath = SVG().path(manualAlarmSVGPath).fill('#fff').center(2800, 970).scale(0.05);
        // group.add(thirdWarnPath);
        // /** 【四号出入口】【烟雾传感器】 */
        // const forthSmokePath = SVG().path(smokeFireSVGPath).fill('red').center(2600, 1470).scale(0.05);
        // group.add(forthSmokePath);
        // /** 【四号出入口】【手动报警】 */
        // const forthWarnPath = SVG().path(manualAlarmSVGPath).fill('#fff').center(2800, 1400).scale(0.05);
        // group.add(forthWarnPath);

        // /**
        //  * 烟雾传感器
        //  * 烟雾传感器
        //  * 烟雾传感器
        //  * 手动报警
        //  * 烟雾传感器
        //  */
        // const leftOnePath = SVG().path(smokeFireSVGPath).fill('red').center(900, 1300).scale(0.05);
        // group.add(leftOnePath);
        // const leftTwoPath = SVG().path(smokeFireSVGPath).fill('red').center(1200, 970).scale(0.05);
        // group.add(leftTwoPath);
        // const centerPath = SVG().path(smokeFireSVGPath).fill('red').center(1500, 1300).scale(0.05);
        // group.add(centerPath);
        // const rightOnePath = SVG().path(manualAlarmSVGPath).fill('#fff').center(1700, 970).scale(0.05);
        // group.add(rightOnePath);
        // const rightTwoPath = SVG().path(smokeFireSVGPath).fill('red').center(2000, 1300).scale(0.05);
        // group.add(rightTwoPath);

        const root = SVG('#g-fas-group');
        root && root.add(group);
    }

    /**
     * @function
     * @desc 更新svg组
     */
    updateSvgGroup() {

    }
}

