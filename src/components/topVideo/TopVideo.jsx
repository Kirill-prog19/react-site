import video from '../../videos/top.mp4'
import styles from './topvideo.module.css'

const TopVideo = () => {
    return (
        <section className={styles.topvideoContainer}>
            <video
                loop
                autoPlay
                muted
            >
                <source src={video} type='video/mp4'/>
            </video>
        </section>
    )
}

export default TopVideo