import styles from './callme.module.css'
import { useForm } from 'react-hook-form'

const CallMe = () => {

    const {
        register,
        formState: {
            errors,
            isValid,
        },
        handleSubmit,
        reset,
    } = useForm({
        mode: 'onBlur',
    });

    const onHandleSubmit = (data) => {
        alert(JSON.stringify(data));

        reset();
    }

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <form onSubmit={handleSubmit(onHandleSubmit)} className={styles.form}>
                    <lable>
                        <p className={styles.lablesHead}>fullname:</p>
                        <input  {...register('fullname', {
                            required: 'это поле обязательно к заполнению!',
                            minLength: {
                                value: 5,
                                message: 'минимальное число символов: 5',
                            }
                        })} className={styles.inputInForm}/>
                        <div className={styles.printError}>
                            {errors?.fullname && <p>{errors?.fullname?.message || 'Errors!'}</p>}
                        </div>
                    </lable>
                    <lable>
                        <p className={styles.lablesHead}>phonenumber:</p>
                        <input  {...register('phonenumber', {
                            required: 'это поле обязательно к заполнению!',
                            minLength: {
                                value: 5,
                                message: 'минимальное число символов: 5',
                            }
                        })} className={styles.inputInForm} type='telephone'/>
                        <div className={styles.printError}>
                            {errors?.phonenumber && <p>{errors?.phonenumber?.message || 'Errors!'}</p>}
                        </div>
                    </lable>
                    <input type="submit" className={styles.submit} disabled={!isValid} value='Call me'/>
                </form>
            </div>

        </section>
    )
}

export default CallMe