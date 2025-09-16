import React from 'react';

import styles from './NotFoundBlock.module.scss';

export const NotFoundBlock = () => {
  return (
    <div className={styles.root}>
      <h1>
        😕
        <br />
        Ничего не найдено
      </h1>
      <p className={styles.description}>К сожелению данная страница отсуствет в нашем интернет-магазине</p>
    </div>
  );
};
