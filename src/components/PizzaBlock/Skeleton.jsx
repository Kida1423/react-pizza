import React from 'react';
import ContentLoader from 'react-content-loader';

const Skeleton = () => (
  <ContentLoader
    className="pizza-block"
    speed={2}
    width={280}
    height={530}
    viewBox="0 0 280 530"
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb">
    <circle cx="137" cy="135" r="125" />
    <rect x="-1" y="284" rx="9" ry="9" width="280" height="24" />
    <rect x="-1" y="331" rx="9" ry="9" width="280" height="88" />
    <rect x="0" y="442" rx="9" ry="9" width="95" height="30" />
    <rect x="127" y="433" rx="25" ry="25" width="152" height="45" />
  </ContentLoader>
);

export default Skeleton;
