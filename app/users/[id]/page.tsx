import React from 'react'

interface Props {
    params:{id:number}
}

const UserDetailpage = async (props :Props) => {
  const {id} = props.params;
  return (
    <div>UserDetailpage {id}</div>
  )
}

export default UserDetailpage