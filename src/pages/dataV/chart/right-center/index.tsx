import React, { FC, useState, useMemo, useEffect } from 'react';
import BorderBox from '@/components/border-box';
import './index.scss';

interface IProps {
    source: {
      [key: string]: any
    }
    [key: string]: any
}

const RightCenter: FC<IProps> = (props) => {
    const { source } = props;

    return (
        <BorderBox
        >
            <div className='RightCenter'>
                RightCenter
            </div>
        </BorderBox>
        
    )
}

export default RightCenter
