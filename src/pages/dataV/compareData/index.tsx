import { Modal } from 'antd';
import React, { FC, useState, useMemo, useEffect } from 'react';
import './index.scss';

interface IProps {
    source: {
        [key: string]: any
    }
    onClose: Function
    [key: string]: any
}

const CompareData: FC<IProps> = (props) => {
    const { source, payload } = props;
    return (
        <Modal
            onCancel={() => props.onClose()}
            footer={null}
            open
            wrapClassName='CompareData-modal'
        >
            内容123
        </Modal>
    )
}

export default CompareData
