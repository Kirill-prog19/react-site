import SvgContent from '../../img/heart2.svg?react'

const Heart = (props) => {
    const {
        width,
        height,
    } = props
    return (
        <SvgContent
            width={width}
            height={height}
        />
    )
}

export default Heart