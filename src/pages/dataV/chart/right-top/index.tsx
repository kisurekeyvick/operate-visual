import React, { FC, useState, useMemo, useEffect } from 'react';
import BorderBox from '@/components/border-box';
import './index.scss';

interface IProps {
    source: {
      [key: string]: any
    }
    [key: string]: any
}

const RightTop: FC<IProps> = (props) => {
    const { source } = props;

    return (
        <BorderBox
        >
            <div className='RightTop'>
                RightTop
            </div>
        </BorderBox>
        
    )
}

export default RightTop
