import { Button, Form, Input } from 'antd';
import { FC, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { appStore } from '@/store/appStore';
import { storageEnum } from '@/service/enum/storageEnum';
import { Storage } from '@/utils/storage';
import LogoImg from '@/assets/img/common/logo.png';
import { api } from '@/api';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import { particlesOptions } from './config';
import './index.scss';

interface ILoginFormData {
  username: string;
  password: string;
  verifyCode: string;
  isRemember: boolean;
}

type ILoginFormKey = keyof ILoginFormData;

const particlesInit = async (main: any) => {
  await loadFull(main);
};

const LoginForm: FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [verifyCodeImg, setVerifyCodeImg] = useState<string>('');
  const [loginFormData, setLoginFormData] = useState<ILoginFormData>({
    username: '',
    password: '',
    verifyCode: '',
    isRemember: false,
  });
  /** 验证信息 */
  const [verifyCodeInfo, setVerifyCodeInfo] = useState<{
    imgBase64: string;
    codeUUID: string;
  }>({
    imgBase64: '',
    codeUUID: '',
  });

  /**
   * @function
   * @desc 刷新验证码
   * @param e
   */
  const refreshVerifyCode = async (e?: React.MouseEvent<HTMLImageElement>) => {
    e?.preventDefault();
    api.getLoginCode().then((res) => {
      if (res.code === 200) {
        const { img, uuid } = res;
        setVerifyCodeInfo({ imgBase64: "data:image/png;base64,"+img, codeUUID:uuid });
      }
    });
  };

  useEffect(() => {
    refreshVerifyCode();
  }, []);

  /**
  * @function
  * @desc 密码加密
  * @param {*} password 
  */
  const convertPasswordToAscii = (password: string) => {
    let asciiPasswordArr = []
    for (let i = 0; i < password.length; i++) {
        let charCode = password.charCodeAt(i)
        charCode = i % 2 == 1 ? charCode - i : charCode + i;
        asciiPasswordArr.push(charCode)
    }
    return asciiPasswordArr.join(',')
  }

  /**
   * @function
   * @desc 加载用户信息
   */
  const loadUserInfo = () => {
    return new Promise((resolve) => {
      api.getUserInfo().then(res => {
        if (res.code === 200) {
          const { roles, user } = res;
          resolve({
            roles, user,
            name: user?.nickName || loginFormData.username
          });
        }
      })
    });
  }

  /**
   * 表单验证成功回调
   * @param form
   */
  const onFinished = async () => {
    refreshVerifyCode();
    console.log('表单登录', loginFormData);

    api.postLogin({
        username: loginFormData.username,
        password:convertPasswordToAscii(loginFormData.password),
        code: loginFormData.verifyCode,
        uuid: verifyCodeInfo.codeUUID,
      })
      .then(async (res) => {
        if (res.code === 200) {
          const {access_token, roles} = res.data;
          appStore.setToken(access_token);
          const userInfo = await loadUserInfo();
          Storage.set(storageEnum.USERINFO, userInfo);
          // appStore.setPageStatus('smartcrew-service__monitoringPage');
          navigate({ pathname: '/dataV' }, { replace: true });
        }
      });
  };

  /**
   * @function
   * @desc 输出框发生变化
   * @param event
   * @param formKey
   */
  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    formKey: ILoginFormKey,
  ) => {
    const { value } = event.target;
    Object.assign(loginFormData, {
      [formKey]: value,
    });
    setLoginFormData(loginFormData);
  };

  return (
    <div className="login-page">
      <Particles id="tsparticles" init={particlesInit} options={particlesOptions} />
      <Form
        onFinish={onFinished}
        layout="vertical"
        form={form}
        className="login-page-form">
        <div className="login-page__title">
          <img src={LogoImg} />
          <span>智慧乘务数字系统</span>
        </div>
        <Form.Item
          label="用户名"
          name="username"
          rules={[{ required: true, message: '请输入用户名！' }]}>
          <Input
            value={loginFormData.username}
            onChange={(event) => handleInputChange(event, 'username')}
            placeholder="请输入用户名"
            // prefix={<UserOutlined />}
            size="large"
          />
        </Form.Item>
        <Form.Item
          label="密码"
          name="password"
          rules={[{ required: true, message: '请输入密码！' }]}>
          <Input.Password
            value={loginFormData.password}
            onChange={(event) => handleInputChange(event, 'password')}
            placeholder="请输入密码"
            // prefix={<LockOutlined />}
            size="large"
          />
        </Form.Item>
        <Form.Item
          label="验证码"
          name="verifyCode"
          rules={[{ required: true, message: '请输入验证码！' }]}>
          <Input
            placeholder="请输入验证码"
            // prefix={<SafetyOutlined />}
            size="large"
            maxLength={4}
            value={loginFormData.verifyCode}
            onChange={(event) => handleInputChange(event, 'verifyCode')}
            suffix={
              <img
                src={verifyCodeInfo.imgBase64}
                onClick={refreshVerifyCode}
                className="login-page-form_capatcha"
                alt="验证码"
              />
            }
          />
        </Form.Item>
        <Form.Item>
          <Button htmlType="submit" className="login-page-form_button">
            登录
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default LoginForm;
