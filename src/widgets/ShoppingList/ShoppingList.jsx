import styles from '../ShoppingList/ShoppingList.module.css'
import del_card from '../../assets/Icons/del_shopping.svg';

const ShoppingList = ({ cartItems, onRemoveItem, onUpdateQty, deliveryPrice = 199, onOrder }) => {

    const totalItemsCost = cartItems
        ? cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
        : 0;

    const totalQty = cartItems
        ? cartItems.reduce((sum, item) => sum + item.qty, 0)
        : 0;

    const grandTotal = totalItemsCost + deliveryPrice;

    const fmt = (n) => n.toLocaleString('ru-RU');

    if (!cartItems || cartItems.length === 0) {
        return <div className={styles.shopping__content}>Корзина пуста</div>;
    }

    return (
        <div className={styles.shopping__content}>
            {cartItems.map((item) => (
                <div key={item.id} className={styles.shopping__content_card}>
                    <div className={styles.shopping__content_card_right}>
                        <img src={item.thumbnail} alt={item.title} />
                        <div className={styles.shopping__content_info}>
                            <h1>{item.title}</h1>
                            <span>{item.price} $</span>
                        </div>
                    </div>
                    <div className={styles.shopping__content_card_left}>
                        <div onClick={() => onUpdateQty(item.id, item.qty - 1)}>-</div>
                        <span>{item.qty}</span>
                        <div onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</div>
                        <div onClick={() => onRemoveItem(item.id)}>
                            <img src={del_card} alt="Удалить" />
                        </div>
                    </div>
                </div>
            ))}
            <div className={styles.shopping__content_promocode}>
                <input type="text" placeholder='Промокод'/>
                <div>Применить</div>
            </div>

            <div className={styles.shopping__sumprod}>
                <h1>Итог</h1>
                <div className={styles.shopping__sumprod_span}>
                    <span>{fmt(totalItemsCost)}</span>
                    <span>$</span>
                </div>
            </div>

            <div className={styles.shopping__delivery}>
                <h1>Доставка</h1>
                <div className={styles.shopping__delivery_span}>
                    <span>{fmt(deliveryPrice)}</span>
                    <span>$</span>
                </div>
            </div>

            <div className={styles.shopping__total}>
                <div className={styles.shopping__total_count}>
                    <h1>Итог</h1>
                    <h2>{'('}{totalQty}{')'}</h2>
                </div>
                
                <div className={styles.shopping__total_span}>
                    <span>{fmt(grandTotal)}</span>
                    <span>$</span>
                </div>
            </div>

            <div className={styles.shopping__order} onClick={() => onOrder && onOrder()}>
                <span>оформить</span>
            </div>


        </div>
    );
    
}

export default ShoppingList;