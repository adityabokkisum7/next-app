import Link from 'next/link';
import React from 'react'

interface User {
    id: number;
    name: string;
}

interface Props {
  sortOrder: string
}

const UserTable = async (props: Props) => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users:User[] = await res.json();
  return (
    <>
    <Link href="/users?sortOrder=name">USERS</Link>
    <ul>
      {users.map(user=><li key={user.id}>{user.name}</li>)}
    </ul>
    </>
  )
}

export default UserTable