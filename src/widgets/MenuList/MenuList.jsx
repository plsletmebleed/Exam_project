import styles from './MenuList.module.css';
import buy_btn from '../../assets/Icons/buy_btn.svg';
import rate_star from '../../assets/Icons/rate_star.svg';

const MenuList = ({ selectedCategory, searchQuery, NavChange, products, onSelectProduct, onAddToCart }) => {
    
    const categoryFilteredProducts = selectedCategory === 'All' ? products : products.filter(product => product.category === selectedCategory);

    const filteredProducts = categoryFilteredProducts.filter(product => {
        const query = searchQuery.toLowerCase();
        return (
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
    });

    return (
        <div className={styles.menu__list}>
            <div className={styles.menu__list_content}>
                {filteredProducts.map((product) => (
                    <div key={product.id} className={styles.menu__list_card} onClick={(e) => { e.preventDefault(); onSelectProduct(product); NavChange('descr'); }}>
                        <div
                            className={styles.menu__list_card_buy_btn}
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (onAddToCart) onAddToCart(product);
                                onSelectProduct(product);
                                // NavChange('shopping');
                            }}
                        >
                            <img src={buy_btn} alt="" />
                        </div>
                        <div className={styles.menu__list_card_price_btn}>
                            <span>{product.price}</span>
                            <span>$</span>
                        </div>
                        <div className={styles.menu__list_card_rate_btn}>
                            <span>{product.rating}</span>
                            <img src={rate_star} alt="" />
                        </div>
                        <img src={product.thumbnail} alt={product.title} className={styles.product__img}/>
                        <div className={styles.menu__list_card_item}>
                            <h1>{product.title}</h1>
                            <span>{product.description}</span>
                        </div>
                    </div>
                ))}
                
            </div>
        </div>
    );
};

export default MenuList;