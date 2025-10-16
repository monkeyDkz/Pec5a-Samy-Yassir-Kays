import React from 'react'
import { formations } from '../formations/data' 
import Link from 'next/link'
const FormationPage = () => {
return (
    <>
        <h1>Nos Formation</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {formations.map((formation) => (
                <div
                    key={formation.id}
                    className="flex flex-col h-full p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200"
                >
                    <h2 className="text-xl font-bold mb-2 text-gray-800">{formation.title}</h2>
                    <p className="text-gray-600">{formation.description}</p>
                    <Link
                        key={formation.id}
                        href={`/formations/${formation.id}`}
                        className="mt-auto self-end px-4 py-2 bg-gray-300 rounded-lg transition-shadow duration-300"
                    >
                        Voir plus
                    </Link>
                </div>
            ))}
        </div>
    </>
)
}

export default FormationPage