import { useNavigate } from 'react-router-dom'

const Button = (props) => {
    const {
        address,
        position,
        zIndex,
        top,
        bottom,
        left,
        right,
        boxShadow,
        width,
        height,
        backgroundColor,
        padding,
        fontFamily,
        fontWeight,
        fontSize,
        color,
        borderRadius,
        border,
        text,
        component,
    } = props;


    const navigate = useNavigate();
    
    const Click = () => {
        navigate(address)
    }



    return (
        <button
            onClick={Click}
            style = {{
                boxShadow: boxShadow,
                position:position,
                zIndex:zIndex, 
                display: 'flex',
                top:top,
                bottom:bottom,
                left:left,
                right:right,
                alignItems: 'center',
                justifyContent: 'center',
                width:width,
                height:height,
                backgroundColor:backgroundColor,
                borderRadius:borderRadius,
                border:border
            }}
        >
            <p
                style = {{
                    padding:padding,
                    fontFamily:fontFamily,
                    fontWeight:fontWeight,
                    fontSize:fontSize,
                    color:color,
                }}
            >
                {text}
            </p>
            {component}
        </button>
    )
}

export default Button