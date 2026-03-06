import styles from './NavBar.module.css';
import filter from '../../assets/Icons/filter.svg';
import search from '../../assets/Icons/search.svg';
import buy_btn from '../../assets/Icons/buy_btn.svg';
import back__arrow from '../../assets/Icons/back_arrow.svg';
import { useState, useEffect } from 'react';

const menu = 'Меню';
const shopping = 'Корзина';

const NavBar = ({ type, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, selectedProduct,NavChange,onAddToCart }) => {
    const [categories, setCategories] = useState([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const handleAdd = () => {
        onAddToCart(selectedProduct);
        NavChange('shopping');
    };

    useEffect(() => {
        const fetchCategories = async () => {
            const response = await fetch("https://dummyjson.com/products");
            const data = await response.json();
            const uniqueCategories = ['All', ...new Set(data.products.map(product => product.category))];
            setCategories(uniqueCategories); 
        };
        fetchCategories();
    }, []);

    const descr = type === 'descr' && selectedProduct ? selectedProduct.title : '';
    const title = type == 'menu' ? menu : type == 'shopping' ? shopping : type == 'descr' ? descr : ' ';

    const openDropdown = () => setIsDropdownOpen(!isDropdownOpen);

    const selectCategory = (category) => {
        setSelectedCategory(category);
        setIsDropdownOpen(false);
    };

    return (
        <nav className={styles.nav}>
            <div className={styles.nav__content}>
                <div className={styles.nav__item}>
                    {type == 'descr' && (
                        <div className={styles.back__btn} onClick={(e) => { e.preventDefault(); NavChange('menu'); }}>
                            <img src={back__arrow} alt="" />
                        </div>
                    )}

                    <h1>{title}</h1>

                    {type == 'menu' && (
                        <div className={styles.dropdown_btn} onClick={openDropdown}>
                            <img src={filter} alt="" />
                            <span>Сортировать по:</span>
                            <span>{selectedCategory}</span>
                            <div className={styles.dropdown}>
                                {isDropdownOpen && (
                                    <ul className={styles.dropdown__list}>
                                        {categories.map((category) => (
                                            <li key={category} className={styles.dropdown__item} onClick={() => selectCategory(category)}>
                                                <span className={styles.dropdown__category}>{category}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    )}
                </div>
                {type == 'menu' && (
                    <div className={styles.nav__search}>
                        <img src={search} alt="" />
                        <input
                            type="text"
                            placeholder='Введите название'
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                )}

                {type == 'descr' && selectedProduct && (
                    <div className={styles.buy__btn} onClick={handleAdd}>
                        <img src={buy_btn} alt="" />
                        <span>В корзину</span>
                    </div>
                )}

            </div>
        </nav>
    );
}

export default NavBar;