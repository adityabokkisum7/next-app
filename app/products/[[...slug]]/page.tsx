import React from 'react'

interface Props {
    params: {slug: string[]}
};

const ProductPage = async (props: Props) => {
    const {slug} = props.params
  return (
    <div>ProductPage {slug}</div>
  )
}

export default ProductPage