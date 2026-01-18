import React from 'react'
import { useParams } from 'react-router-dom'

const ProjectsDetail = () => {
    const {id} = useParams()
  return (
    <div>ProjectsDetail
        <h1 className="text-3xl font-bold">Project ID:{id}</h1>
    </div>
  )
}

export default ProjectsDetail