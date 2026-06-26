import React from 'react'
import { useLoaderData,useParams } from 'react-router-dom'


function Github() {
  const data = useLoaderData()
  
  return (
    <div>Github
      <h1>{data.name}</h1>
      <p>{data.followers}</p>
      <img src={data.avatar_url} alt="avatar" />
    </div>
  )
}

export default Github

export const  githubLoader = async ({params}) => {
  const response = await fetch(`https://api.github.com/users/${params.username}`)
  if (!response.ok) {
    throw new Error('Failed to fetch GitHub user data')
  }
  const data = await response.json()
  return data
} 