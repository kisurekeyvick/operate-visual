import { useEffect, useState } from 'react';
import { useNavigate } from 'umi';
import { Badge, Button, Form, Modal, Pagination, Divider, Card, Input, message,
    Row, Col, Spin, Tooltip, Empty, Table, Tag, Radio
} from "antd";
import type { RadioGroupProps } from 'antd'
import type { ColumnsType, TableProps } from 'antd/es/table'
import IconFont from '@/components/icon-font';
import { api } from '@/api';
import { ICardItem, getMockCardListData } from './config';
import './index.scss';

type Props = {}

const FireLinkage: React.FC<Props> = (props) => {
    const navigate = useNavigate();
    /** 加载中 */
    const [loading, setLoading] = useState<boolean>(false);
    /** 卡片列表 */
    const [cardList, setCardList] = useState<Array<ICardItem>>([]);
    /** 气灭状态 */
    const [status, setStatus] = useState<string>('');

    const loadData = (nextStatus?: string) => {
        setLoading(true);
        getMockCardListData().then((res: any) => {
            if (res.code === 0) {
                setCardList(res.data);
            }
        }).finally(() => {
            setLoading(false);
        });

        api.getDeviceStatus().then(res => {
            if (res.code === '200') {
                const { data } = res;
            }
        });
    }

    useEffect(() => {
        loadData();
    }, [])

    /**
     * @function
     * @desc 构建卡片列表
     */
    const buildCardList = () => {
        return cardList.map((item, index) => {
            const columns: ColumnsType<Record<string, any>>= [
                {
                    key: 'serialNum',
                    title: '模块编号',
                    dataIndex: 'serialNum',
                    width: 80,
                },
                {
                    key: 'signalDescription',
                    title: '信号描述',
                    dataIndex: 'signalDescription',
                },
                {
                    key: 'signalStatusName',
                    title: '模块状态',
                    dataIndex: 'signalStatusName',
                    render: (value: any, record: Record<string, any>) => {
                        if (record.signalStatus === 'ABNORMAL') {
                            return <Tag color="red">{ value }</Tag> 
                        }

                        return <Tag color="green">{ value }</Tag>
                    },
                },
            ]

            return (
                (
                    <Card
                        hoverable 
                        key={item.id} 
                        className='collection-List__item'
                    >
                        <p className='collection-List__item-title'>{ item.title }</p>
        
                        <Table 
                            columns={columns}
                            pagination={false}
                            rowKey="serialNum"
                            dataSource={item.indicatorList}
                            size="small"
                        />
                    </Card>
                )
            )
        })
    }

    /**
     * @function
     * @desc 按钮状态发生改变
     * @param event 
     */
    const handleRadioChange: RadioGroupProps['onChange'] = (event) => {
        const nextStatus = event.target.value
        setStatus(nextStatus);
        loadData(nextStatus);
    }

    return (
        <div className='data-collection'>
            <Spin spinning={loading}>
                <div className='data-collection__top'>
                    <span className='title-name'>官任站气体灭火盘状态汇总一</span>
                    <div className='title-btnList'>
                        <Radio.Group 
                            optionType="button"
                            buttonStyle="solid"
                            value={status} onChange={handleRadioChange} size='small'>
                            <Radio.Button value="status_one" type=''>气体灭火状态一</Radio.Button>
                            <Radio.Button value="status_two">气体灭火状态二</Radio.Button>
                        </Radio.Group>
                    </div>
                </div>

                <div className='collection-List'>
                    {
                        cardList.length > 0 && buildCardList()
                    }
                    {
                        cardList.length === 0 && (<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />)
                    }
                </div>
            </Spin>
        </div>
    )
}

export default FireLinkage
