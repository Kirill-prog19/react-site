import SvgContent from '../../img/Icons/profile/7.svg?react'

const ProfileIcon = (props) => {
    const {
        width,
        height,
        color,
        lineWidth,
    } = props
    return (
            <SvgContent
                width = {width}
                height = {height}
                stroke = {color}
                fill={color}
                stroke-width = {lineWidth}
            />
    )
}

export default ProfileIcon;