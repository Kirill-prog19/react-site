import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import styles from './validate.module.css'
import Button from '../../components/button/Button';
import img from '../../img/validate2.jpg'

const Validate = () => {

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

    const navigate = useNavigate();
    const comparisonArrData = (arr, data) => {
            const result = arr.some(user => user.login === data.login && user.password == data.password)
            if (result) {
                navigate('/profile');
            }
    }
    const onHandleSubmit = (data) => {
        fetch('/login.json')
            .then(jsonArr => jsonArr.json())
            .then(arr => comparisonArrData(arr, data))
        reset();

    }

    return (
        <section className={styles.section}>
            <img className={styles.image} src={img} alt=''/>
            <div className={styles.container}>

                <form onSubmit={handleSubmit(onHandleSubmit)} className={styles.form}>
                    <lable>
                        <p className={styles.lablesHead}>login:</p>
                        <input  {...register('login', {
                            required: 'это поле обязательно к заполнению!',
                            minLength: {
                                value: 5,
                                message: 'минимальное число символов: 5',
                            }
                        })} className={styles.inputInForm}/>
                        <div className={styles.printError}>
                            {errors?.login && <p>{errors?.login?.message || 'Errors!'}</p>}
                        </div>
                    </lable>

                    <lable>
                        <p className={styles.lablesHead}>password:</p>
                        <input {...register('password', {
                            required: 'это поле обязательно к заполнению!',
                            minLength: {
                                value: 5,
                                message: 'минимальное число символов: 5',
                            }
                        })} className={styles.inputInForm} type='password'/>
                        <div className={styles.printError}>
                            {errors?.password && <p>{errors?.password?.message || 'Errors!'}</p>}
                        </div>
                    </lable>
                    
                    <input type="submit" className={styles.submit} disabled={!isValid} value='LogIn'/>
                    <Button
                        address='/registration'
                        width={100}
                        height={50}
                        text='LogUp'
                        backgroundColor='rgba(0, 0, 0, 0.4'
                        color='white'
                        borderRadius={25}
                        boxShadow='3px 2px 5px rgba(0, 0, 0, 0.4), -3px -2px 5px rgba(255, 255, 255, 0.4)'

                    />
                </form>

            </div>
        </section>
    )
}

export default Validate