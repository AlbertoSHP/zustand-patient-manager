import { usePatientStore } from '../store'
import type { Patient } from '../types';
import PatientDetails from './PatientDetails';

const PatientList = () => {
  const { patients } = usePatientStore();

  console.log(patients)
  return (
    <div  className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll">
      {patients.length === 0 ? (
        <>
          <h2 className="font-black text-3xl text-center">No patients available</h2>
          <p className="text-xl mt-5 mb-10 text-center">
            Comienza agredando pacientes {''}
            <span className="text-indigo-600 font-bold">y aparecerán en este lugar</span>
          </p>
        </>
      ) : (
        <>
          <h2 className="font-black text-3xl text-center">Patient List</h2>
          <p className="text-xl mt-5 mb-10 text-center">
            Manage your {''}
            <span className="text-indigo-600 font-bold">Patient and appointments</span>
          </p>
          {patients.map((patient: Patient) => (
            <PatientDetails key={patient.id} patient={patient}/>
          ))}
        </>
      )}
    </div>
  )
}

export default PatientList
