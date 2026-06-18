import { useForm } from 'react-hook-form'
// import { useNavigate } from 'react-router-dom'

import styles from './registration.module.css'
// import Button from '../../components/button/Button';

const Registration = () => {

    // const user = {
    //     login: 'Kirill',
    //     password: '12345',
    // }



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

    // const navigate = useNavigate();


    // const comparisonArrData = (arr, data) => {
    //         const result = arr.some(user => user.login === data.login && user.password == data.password)
    //         if (result) {
    //             navigate('/profile');
    //         }
    // }


    const onHandleSubmit = (data) => {
        // fetch('/login.json')
        //     .then(jsonArr => jsonArr.json())
        //     .then(arr => comparisonArrData(arr, data))
                
        // alert(JSON.stringify(data), arr);
        // if (JSON.stringify(user) == JSON.stringify(data)) {
        //     navigate('/profile');
        // } else {
        //     alert('Доступ запрещён!');
        // }


        //my try
        // fetch('/login.json')
        //     .then(jsonArr => jsonArr.json())
        //     .then(arr => arr.append(data))
        // reset();

        alert('user '+JSON.stringify(data)+' is added');

        reset();
    }



    return (
        <section className={styles.section}>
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
                    
                    <input type="submit" className={styles.submit} disabled={!isValid} value='LogUp'/>
                </form>

            </div>
        </section>
    )
}

export default Registration