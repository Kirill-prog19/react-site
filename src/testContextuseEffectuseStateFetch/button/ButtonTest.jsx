import { useContext } from 'react'
import { TestContext } from '../page/PageTest'
const Button = (props) => {

    const context = useContext(TestContext);

    const {
        text,
    } = props;
    return (
        <button
            style={{
                width: context.width,
                height: context.height,
                color: context.color,
                backgroundColor: context.backgroundColor,
            }}
        >
            {text}
        </button>
    )
}

export default Button