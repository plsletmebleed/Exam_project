import styles from './OrderPage.module.css';
import pizza from '../../assets/Images/pizza.png';

const OrderPage = ({ onToMenu }) => {
    return (
        <div className={styles.order__content}>
            <img src={pizza} alt="" />
            <span>Ваш заказ успешно оформлен!</span>
            <div className={styles.order__to_menu} onClick={() => onToMenu && onToMenu()}>
                <span>Сделать новый</span>
            </div>
        </div>
    );
}

export default OrderPage;