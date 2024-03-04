import { useEffect, useState, useRef } from 'react';
import { Button, Modal } from 'antd';
import gas1 from '@/assets/img/gas1.png';
import gas2 from '@/assets/img/gas2.png';
import { api } from '@/api';
import './index.scss'

type Props = {
    onClose: Function
    [key: string]: any
}

let gasAlarmCtrlValue = 'gas1'

const PutFireModal: React.FC<Props> = (props) => {
    const [gasAlarmCtrl, setgasAlarmCtrl] = useState<{
        value: string,
        time: number
    }>({
        value: 'gas1',
        time: Date.now()
    })
    const timerRef = useRef<{
        changePic: NodeJS.Timer | null
    }>({
        changePic: null,
    });

    const handleChangePic = () => {
        const nextValue = gasAlarmCtrlValue === 'gas1' ? 'gas2' : 'gas1';
        gasAlarmCtrlValue = nextValue;
        setgasAlarmCtrl({
            time: Date.now(),
            value: nextValue
        });
    }
    
    useEffect(() => {
        handleChangePic();

        timerRef.current.changePic = setInterval(() => {
            handleChangePic();
        }, 1000) 

        return () => {
            timerRef.current.changePic && clearInterval(timerRef.current.changePic);
        }
    }, [])

    return (
        <Modal
            onCancel={() => props.onClose()}
            open
            width={950}
            footer={(
                <>
                    <Button type="primary" onClick={() => props.onClose()}>关闭</Button>
                </>
            )}
        >
            <div className='putFireModal-container'>
                { gasAlarmCtrlValue === 'gas1' && <img alt='pic' src={gas1} /> }
                { gasAlarmCtrlValue === 'gas2' && <img alt='pic' src={gas2} /> }
            </div>
        </Modal>
    )
}

export default PutFireModal
