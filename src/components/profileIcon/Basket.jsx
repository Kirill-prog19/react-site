import SvgContent from '../../img/Icons/basket/4.svg?react';

const Basket = (props) => {
    const {
        width,
        height,
        color,
        lineWidth,
    } = props;
    return (
        <SvgContent
            width = {width}
            height = {height}
            stroke = {color}
            stroke-width={lineWidth}
        />
    )
}

export default Basket