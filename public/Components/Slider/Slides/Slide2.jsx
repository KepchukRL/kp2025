import styles from "./Slide.module.css"

function Slide2() {

    return (
        <>
            <div className={styles.SlideA}>
                <div className={styles.InnerText}>
                    <p className={styles.MainText}>КАЧЕСТВО</p>
                    <p className={styles.DescText}>На каждом этапе в ремонте есть контрольные точки, от которых <br /> зависит конечный результат, именно они определяют качество <br /> ремонта. Мы знаем эти точки и не упускаем их из вида. Именно <br /> такой подход дает гарантию на произведенные работы.</p>
                    <button className={styles.BtnText}>ПОЛУЧИТЬ БЕСПЛАТНУЮ КОНСУЛЬТАЦИЮ</button>
                </div>
            </div>
        </>
    )
}

export default Slide2