import { Outlet, useNavigate, history } from 'umi';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { ConfigProvider, Breadcrumb, Layout, Menu, Button, Dropdown, Radio, Divider } from 'antd';
import { MenuUnfoldOutlined, MenuFoldOutlined, CaretDownOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { storageEnum } from '@/service/enum/storageEnum';
import { Storage } from '@/utils/storage';
import { observer } from 'mobx-react-lite';
import metroLogo from '@/assets/img/metro-logo.png';
import xmlogo from '@/assets/img/xmlogo.png';
import copyRight from '@/assets/img/copyright.png';
import subTitle from '@/assets/img/subtitle.png';
import title from '@/assets/img/title.png';
import { getMenuItems } from './config';
import './index.scss';

type Props = {}
const { Header, Content, Footer, Sider } = Layout;
const AdminLayout: React.FC<Props> = (props) => {
    const navigate = useNavigate();
    const [year, setYear] = useState<string>(dayjs().format('YYYY'));
    const [routeMenu, setRouteMenu] = useState<MenuProps['items']>([]);
    /** 是否折叠 */
    const [collapsed, setCollapsed] = useState<boolean>(false);
    /** 菜单展开项 */
    const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
    /** 用户信息 */
    // const [userInfo, setUserInfo] = useState<{
    //     nickName: string
    //     roles: string[]
    //     avatar: string
    // }>({
    //     nickName: '',
    //     roles: [],
    //     avatar: ''
    // })
    /** 选中的页面tab */
    const [tabPage, setTabPage] = useState<'fireLinkage' | 'fasChart'>('fasChart');

    const [isChart, setIsChart] = useState<boolean>(false)

    useEffect(() => {
        setIsChart(history.location.pathname.includes('fasChart'));
    }, [])

    /**
     * @function
     * @desc  点击左侧菜单按钮
     * @param param0 
     */
    // const handleClickMenu = ({ item, key, keyPath, domEvent }: any) => {
    //     navigate(key);
    //     setSelectedKeys([key]);
    // }

    /**
     * @function
     * @desc 退出登录
     */
    // const handleExit = () => {
    //     Storage.remove(storageEnum.USERINFO);
    //     navigate({ pathname: '/' }, { replace: true });
    // }

    // const items: MenuProps['items'] = [
    //     { 
    //         key: '1',
    //         label: (<span onClick={handleExit}>退出登录</span>)
    //     }
    // ]

    /**
     * @function
     * @desc tab界面切换
     * @param pageName 
     */
    const handleTabPageChange = (pageName: 'fireLinkage' | 'fasChart') => {
        setTabPage(pageName);
        navigate({ pathname: `/fas/${pageName}` }, { replace: true });
    }

    return (
        <ConfigProvider
            theme={{
                token: { 
                    colorPrimary: '#565656',
                    borderRadius: 2
                }
            }}
        >
            <Layout
                className='admin-layout'
            >
                <Layout 
                    className={
                        `admin-layout__container ${isChart ? 'chart' : ''}`
                    }
                >
                    <Header
                        className='admin-layout__head'
                    >
                        <div className='admin-layout__head-left'>
                            <div className='head-pic'>
                                <img src={xmlogo} alt='logo' />
                            </div>
                            {/* <div className='head-bottom'>
                                <span 
                                    onClick={() => handleTabPageChange('fasChart')} 
                                    className={`${tabPage === 'fasChart' ? 'select' : ''}`}>站厅层</span>
                                <Divider type="vertical" />
                                <span 
                                    onClick={() => handleTabPageChange('fireLinkage')}
                                    className={`${tabPage === 'fireLinkage' ? 'select' : ''}` }>火灾联动</span>
                            </div> */}
                        </div>
                        <div className='admin-layout__head-right'>
                            <img className='right-title' src={title} />
                            <img className='right-subTitle' src={subTitle} />
                            <img className='copyright' src={copyRight} alt='copyright' />
                        </div>

                        {/* <div className='admin-layout__head-right'>
                            <Dropdown menu={{ items }} placement="bottomLeft" arrow>
                                <div className='head-menu__item'>
                                    <img src={ userInfo.avatar || 'https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png'} />
                                    <span className='user-name'>您好</span>
                                </div>
                            </Dropdown>
                        </div> */}
                    </Header>
                    <Layout>
                        {/* <Breadcrumb style={{ margin: '12px 0' }}>
                            <Breadcrumb.Item>Home</Breadcrumb.Item>
                            <Breadcrumb.Item>List</Breadcrumb.Item>
                            <Breadcrumb.Item>App</Breadcrumb.Item>
                        </Breadcrumb> */}
                        <Content
                            className='admin-layout__route-content'
                        >
                            <Outlet/>
                        </Content>
                    </Layout>
                    {/* <Footer className='admin-layout__foot'>©{year}</Footer> */}
                </Layout>
            </Layout>
        </ConfigProvider>
    )
}

export default observer(AdminLayout)