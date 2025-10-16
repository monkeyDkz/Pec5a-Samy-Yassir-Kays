import React from 'react'
import { formations } from '../data' 

const singleFormation = ({ params }: { params: { id: string } }) => {
const formation = formations.find(f => f.id === parseInt(params.id))

if (!formation) {
    return <div>Formation non trouvée</div>
}

return (
    <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">{formation.title}</h1>
        <div className="space-y-3">
            <p><strong className="font-semibold">Description:</strong> {formation.description}</p>
            <p><strong className="font-semibold">Durée:</strong> {formation.duration}</p>
            <p><strong className="font-semibold">ID:</strong> {formation.id}</p>
        </div>
    </div>
)
}

export default singleFormation