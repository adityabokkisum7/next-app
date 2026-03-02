import React from 'react'

interface Props {
    params: {id: number; photoId: number}
};

const PhotoPage = async (props: Props) => {
  const {id,photoId} = props.params;
  return (
    <div>PhotoPage {id} {photoId}</div>
  )
}

export default PhotoPage