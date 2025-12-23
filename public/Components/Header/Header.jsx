import styles from "./Header.module.css"

function Header() {

  return (
    <>
      <div className={styles.Main}>
        <div className={styles.Nav}>
          <div className={styles.Logo}>
            <img src="./Img/LogoK3.svg" alt="" />
          </div>
          <div className={styles.Navig}>
            <button className={styles.Btn}>НАШИ РАБОТЫ</button>
            <button className={styles.Btn}>МАТЕРИАЛЫ</button>
            <button className={styles.Btn}>ПРАЙС</button>
            <button className={styles.Btn}>О НАС</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header