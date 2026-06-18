import SvgContent from '../../img/Icons/search/4.svg?react';

const Search = (props) => {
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
            stroke-width={0}
        />
    )
}

export default Search