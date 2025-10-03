
import React from 'react';

function Heading({text, level = 1, className= ''}) {
    const HeadingTag = `h${level}`;

    return <HeadingTag className={className}>{text}</HeadingTag>
}

export default Heading;