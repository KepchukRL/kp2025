import styles from "./HomePage.module.css"

import Header from "../../Header/Header"
import Slider from "../../Slider/Slider"

function HomePage() {

    return (
        <>
            <Header></Header>
            <div className={styles.Sldier}>
                <Slider></Slider>
            </div>

        </>
    )
}

export default HomePage
