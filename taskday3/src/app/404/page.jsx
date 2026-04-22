import React from 'react';
import ErrorComponent from '@/app/component/ErrorComponent/page';
const index = () => {
    return (
        <div>
            <ErrorComponent/>
        </div>
    );
};

export default index;
index.getLayout = function(page){
    return <>{page}</>
}