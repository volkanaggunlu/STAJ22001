import CategoryProductShowcase from '@/components/organisms/CategoryProductShowcase';
import React from 'react';

const Magaza: React.FC = () => {
    return (
        <div className="w-full bg-black">
            <CategoryProductShowcase category="oyuncak-seti-2025-ocak" title="Örgü Öğrenme Setleri" subtext={"Kolayca örgü örmeyi öğren"} expanded={true} />
            {/* <CategoryProductShowcase category='Oyuncak Seti' title='Örgü Öğrenme Setleri' expanded={true}/>
            <CategoryProductShowcase category='İpler' title='İpler' expanded={true}/> */}
        </div>
    );
};

export default Magaza;