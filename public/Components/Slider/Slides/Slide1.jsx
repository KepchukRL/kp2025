import styles from "./Slide.module.css"

function Slide1() {

    return (
        <>
            <div className={styles.SlideA}>
                <div className={styles.InnerText}>
                    <p className={styles.MainText}>КРЕАТИВ</p>
                    <p className={styles.DescText}>На каждом этапе в ремонте есть контрольные точки, от которых зависит <br/>
конечный результат, именно они определяют качество ремонта. Мы <br/>
знаем эти точки и не упускаем их из вида. Именно такой подход дает <br />
гарантию на произведенные работы.</p>
<button className={styles.BtnText}>ПОЛУЧИТЬ БЕСПЛАТНУЮ КОНСУЛЬТАЦИЮ</button>
                </div>
            </div>
        </>
    )
}

export default Slide1