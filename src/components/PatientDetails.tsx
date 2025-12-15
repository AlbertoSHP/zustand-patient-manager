import { toast } from "react-toastify"
import { usePatientStore } from "../store"
import type { Patient } from "../types"
import PatientDetailItem from "./PatientDetailItem"

type PatientDetailsProps = {
    patient: Patient
}

const PatientDetails = ({ patient }: PatientDetailsProps) => {

    const { deletePatient, getPatiendById } = usePatientStore();

  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
        <PatientDetailItem label="ID" value={patient.id} />
        <PatientDetailItem label="Name" value={patient.name} />
        <PatientDetailItem label="Caretaker" value={patient.caretaker} />
        <PatientDetailItem label="Email" value={patient.email} />
        <PatientDetailItem label="Date" value={patient.date.toString()} />
        <PatientDetailItem label="Symptoms" value={patient.symptoms} />

        <div className="flex flex-col lg:flex-row gap-3 justify-between mt-10">
            <button
                type="button"
                className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-md uppercase"
                onClick={() => getPatiendById(patient.id)}
            >
                Edit
            </button>
            <button
                type="button"
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-10 rounded-md uppercase"
                onClick={() => {
                    deletePatient(patient.id)
                    toast.error('Patient deleted successfully')
                }}
            >
                Delete
            </button>
        </div>
    </div>
  )
}

export default PatientDetails
