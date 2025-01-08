import styles from './error.module.scss'

export const Error = () => {
    return(
        <div className={styles.content}>
            <h1 className={styles.text}>
                404 - Not Found
            </h1>
        </div>
    )
}