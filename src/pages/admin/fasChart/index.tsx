import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'umi';
import { Badge, Button, Form, Modal, Pagination, Divider, Card, Input, message,
    Row, Col, Spin, Tooltip, Empty, Table, Tag, Radio
} from "antd";
import { AimOutlined } from '@ant-design/icons';
import type { RadioChangeEvent } from 'antd';
import Line from '@/pages/admin/fasChart/line';
import dayjs from 'dayjs';
import { api } from '@/api';
import PutFireModal from '@/pages/admin/fasChart/putFireModal';
import metroLogo from '@/assets/img/metro-logo.png';
import metroLine from '@/assets/img/chart/line01.png';
import { loadChartData, radioOptions, dateList, messageListItem } from './config';
import './index.scss';

type Props = {}

const fasChart: React.FC<Props> = (props) => {
    const navigate = useNavigate();
    /** 加载中 */
    const [loading, setLoading] = useState<boolean>(false);
    /** 定时器 */
    const timerRef = useRef<{
        loadDataTime: NodeJS.Timer | null
        loadMessage: NodeJS.Timer | null
    }>({
        loadDataTime: null,
        loadMessage: null
    });
    /** 数据 */
    const [chartData, setChartData] = useState<any>(null);
    const [radioValue, setRadioValue] = useState<string>('A');
    /** 时间 */
    const [time, setTime] = useState<{
        timeCN: string
        timeNum: string
    }>({ timeCN: '', timeNum: '' });
    /** 消息列表 */
    const [messageList, setMessageList] = useState<messageListItem[]>([]);
    /** svg操作 */
    const [svgAction, setSvgAction] = useState<{
        actionName: string,
        time: number
        payload?: any
    }>({
        actionName: '',
        time: 0,
        payload: null
    });
    /** 灭火弹窗 */
    const [putFireModalProps, setPutFireModalProps] = useState<{
        show: boolean
        gasAlarmCtrl: boolean
    }>({
        show: false,
        gasAlarmCtrl: false
    });
    
    /**
     * @function
     * @desc 加载数据
     */
    const loadData = () => {
        // setLoading(true);

        api.getDeviceStatus().then(res => {
            if (res.code === '200') {
                setChartData(res.data);
            }
        }).finally(() => {
            // setLoading(false);
        });
    }

    /**
     * @function
     * @desc 更新时间
     */
    const updateTime = () => {
        const dayTime = dayjs();
        const date = dayTime.format('d')
        setTime({
            timeCN: `${dayTime.format('YYYY-MM-DD')} ${dateList[date]}`,
            timeNum: dayTime.format('HH:mm:ss')
        });
    }

    /**
     * @function
     * @desc 加载消息数据
     */
    const loadMessageList = () => {
        const minSize = 7;

        api.getFasMessageList({}).then((res: any) => {
            if (res.code === '200') {
                const list = res.data.map((item: any) => {
                    const time = item.time ? dayjs(item.time).format('YYYY-MM-DD HH:mm:ss') : '--';
                    return {
                        ...item,
                        time
                    }
                });

                if (list.length < minSize) {
                    const needLenth = minSize - list.length;
                    const additionList = Array(needLenth).fill('').map(() => ({
                        time: '--',
                        title: '--',
                        controlName: '--',
                        description: '--'
                    }));
                    list.push(...additionList);
                }

                setMessageList(list);
            }
        });
    }

    /**
     * @function
     * @desc radio发生变化
     * @param param0 
     */
    const hanleRadioChange = ({ target: { value } }: RadioChangeEvent) => {
        setRadioValue(value);
    }

    /**
     * @function
     * @desc 页面重置
     */
    const handleAdapter = () => {
        setSvgAction({
            actionName: 'svgAdapter',
            time: Date.now()
        });
    }

    /**
     * @function
     * @desc 点击灭火
     */
    const handlePutOutFire = () => {
        api.getControlRelay({data: {
            gasAlarmCtrl: true
        }}).then(res => {
            if (res.code === '200') {
                setPutFireModalProps({
                    show: true,
                    gasAlarmCtrl: res.data
                })
            }
        });
    }

    /**
     * @function
     * @desc 关闭灭火弹窗
     */
    const handleClosePutFire = () => {
        api.getControlRelay({data: {
            gasAlarmCtrl: false
        }});

        setPutFireModalProps({
            ...putFireModalProps,
            show: false
        })
    }

    useEffect(() => {
        updateTime();
        loadData();
        loadMessageList();

        timerRef.current.loadDataTime = setInterval(() => {
            loadData();
            updateTime();
        }, 1000 * 1);

        timerRef.current.loadMessage = setInterval(() => {
            loadMessageList();
        }, 1000 * 15);

        return () => {
            timerRef.current.loadDataTime && clearInterval(timerRef.current.loadDataTime);
            timerRef.current.loadMessage && clearInterval(timerRef.current.loadMessage);
        };
    }, [])

    return (
        <div className='fasChart-container'>
            <Spin spinning={loading}>
                {/* <div className='fasChart-container__top'>
                    <span className='title-name'>将军祠站站厅层公共区FAS系统图</span>

                    <div className='top-btnList'>
                        <Radio.Group
                            options={radioOptions}
                            onChange={hanleRadioChange}
                            value={radioValue}
                            optionType="button"
                            buttonStyle="solid"
                            size='small'
                        />
                    </div>
                </div> */}
                <div 
                    className='fasChart-container__putOutFire'
                    onClick={handlePutOutFire}
                >
                    气体灭火
                </div>

                { putFireModalProps.show && <PutFireModal 
                    {...putFireModalProps}
                    onClose={handleClosePutFire}
                /> }

                <div 
                    className='fasChart-container__Adapter'
                    onClick={handleAdapter}
                >
                    <AimOutlined />
                </div>

                <div className='fasChart-container__line'>
                    <Line 
                        chartData={chartData}
                        svgAction={svgAction}
                    />
                </div>
                <div className='fasChart-container__bottom'>
                    <div className='bottom-left'>
                        <img src={metroLogo} alt='metroLogo' />
                    </div>
                    <div className='bottom-center'>
                        <img src={metroLine} alt='metroLine' />
                    </div>
                    <div className='bottom-right'>
                        <span>{ time.timeCN }</span>
                        <span>{ time.timeNum }</span>
                    </div>
                    {/* <div className='bottom-right message-list'>
                        {
                            messageList.map((item, index) => {
                                return (
                                    <div 
                                        className={`message-list__item`} 
                                        key={index}
                                    >
                                        <div className='message-list__item-detail'>
                                            <span>{ item.time }</span>
                                            <span>{ item.title }</span>
                                            <span>{ item.controlName }</span>
                                            <span>{ item.description }</span>
                                        </div>
                                        <div className='message-list__item-btn'>
                                            <Button size='small'>确认</Button>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div> */}
                </div>
            </Spin>
        </div>
    )
}

export default fasChart
