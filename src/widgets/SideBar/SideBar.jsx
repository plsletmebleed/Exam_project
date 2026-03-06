import  styles from './SideBar.module.css';
import prof_pic from '../../assets/Icons/profile.svg';
import menu from '../../assets/Icons/menu_link.svg';
import bin from '../../assets/Icons/bin_link.svg';
import prof_link from '../../assets/Icons/prof_link.svg';
import exit_btn from '../../assets/Icons/exit_btn.svg';


const SideBar = ({ NavChange, cartCount = 0 }) => {
    return (
        <aside>
            <div className={styles.profile}>
                <img src={prof_pic} alt=""/>
                <div className={styles.profile__user}>
                    <h1>Дмитрий</h1>
                    <span>pepe@ya.ru</span>
                </div>
                
            </div>
            <nav className={styles.nav}>
                <ul className={styles.nav__list}>
                    <li>
                        <a href="" className={styles.nav__list_link} onClick={(e) => { e.preventDefault(); NavChange('menu'); }}>
                            <img src={menu} alt="" />
                            <p>Меню</p>
                        </a>
                    </li>
                    <li>
                        <a href="" className={styles.nav__list_link} onClick={(e) => { e.preventDefault(); NavChange('shopping'); }}>
                            <img src={bin} alt="" />
                            <p>Корзина</p>
                            {cartCount > 0 && (
                                <div className={styles.bin__count}>{cartCount}</div>
                            )}
                        </a>
                    </li>
                    <li>
                        <a href="" className={styles.nav__list_link}>
                            <img src={prof_link} alt="" />
                            <p>Профиль</p>
                        </a>
                    </li>
                </ul>
            </nav>

            <button>
                <img src={exit_btn} alt="" />
                <span>Выйти</span>
            </button>
        </aside>
    );
}

export default SideBar;