import styles from './DescrList.module.css';
import rate_star from '../../assets/Icons/rate_star.svg';

const DescrList = ({ selectedProduct}) => {

    return (
        <div className={styles.descrt__content}>
            <div className={styles.descrt__img}>
                <img src={selectedProduct.thumbnail} alt="" />
            </div>
            <div className={styles.descrt__info}>
                <div className={styles.descr_price}>
                    <h1>Цена</h1>
                    <div className={styles.descr_price_cost}>
                        <span>{selectedProduct.price}</span>
                        <span>$</span>
                    </div>
                </div>
                
                <div className={styles.descr_rate}>
                    <h1>Рейтинг</h1>
                    <div className={styles.descr_rate_cost}>
                        <span>{selectedProduct.rating}</span>
                        <img src={rate_star} alt="" />
                    </div>
                </div>

                <h2>{selectedProduct.description}</h2>
            </div>
        </div>
    );
}

export default DescrList;