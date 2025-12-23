import styles from "./Slide.module.css"

    function Slide3() {

        return (
           <>
                      <div className={styles.SlideA}>
                          <div className={styles.InnerText}>
                              <p className={styles.MainText}>КОМФОРТ</p>
                              <p className={styles.DescText}>Спокойствие и уверенность при реализации проекта, <br /> удобство и уют в готовом интерьере
<br />К3 - с нами всегда комфортно!.</p>
          <button className={styles.BtnText}>ПОЛУЧИТЬ БЕСПЛАТНУЮ КОНСУЛЬТАЦИЮ</button>
                          </div>
                      </div>
                  </>
        )
    }

export default Slide3