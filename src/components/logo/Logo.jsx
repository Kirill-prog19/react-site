import SvgContent from '../../img/logo/logo.svg?react'

const Logo = (props) => {
    const {
        width,
        height,
        color,
    } = props;
    return (
        <SvgContent
            width={width}
            height={height}
            fill={color}
        />
    )
}

export default Logo