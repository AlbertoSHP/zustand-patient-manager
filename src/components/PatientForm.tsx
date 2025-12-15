import { useForm } from "react-hook-form"
import Error from "./Error"
import type { DraftPatient } from "../types"
import { usePatientStore } from "../store"
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function PatientForm() {
    const { addPatient, activeId, patients, updatePatient } = usePatientStore();
    const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<DraftPatient>()

    const savePatient = (data: DraftPatient) => {
        if (activeId) {
            updatePatient(data);
            toast.success('Patient updated successfully');
        } else {
            addPatient(data);
            toast.success('Patient added successfully');
        }
        reset()
    }

    useEffect(() => {
        if (activeId) {
            const activedPatient = patients.find(patient => patient.id === activeId);
            if (activedPatient) {
                setValue('name', activedPatient.name);
                setValue('caretaker', activedPatient.caretaker);
                setValue('email', activedPatient.email);
                setValue('date', activedPatient.date);
                setValue('symptoms', activedPatient.symptoms);
            }
        }
    }, [activeId, setValue, patients]);
  
  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
        <h2 className="font-black text-3xl text-center">Patient tracker {activeId ? 'Edit' : 'Add'}</h2>

        <p className="text-lg mt-5 text-center mb-10">
            Add Patient and {''}
            <span className="text-indigo-600 font-bold">Management</span>
        </p>

        <form 
            className="bg-white shadow-md rounded-lg py-10 px-5 mb-10"
            noValidate
            onSubmit={handleSubmit(savePatient)}
        >
              <div className="mb-5">
                  <label htmlFor="name" className="text-sm uppercase font-bold">
                      Patient
                  </label>
                  <input  
                      id="name"
                      className="w-full p-3  border border-gray-100"
                      type="text"
                      placeholder="Patient name"
                      {...register('name', {
                        required: 'Name patient is required',
                        maxLength: {
                            value: 8,
                            message: 'Maximum length is 8 characters'
                        }
                      })}
                  />
                    { errors.name && <Error>{errors.name?.message}</Error>}
              </div>

              <div className="mb-5">
                <label htmlFor="caretaker" className="text-sm uppercase font-bold">
                    Caretaker 
                </label>
                <input  
                    id="caretaker"
                    className="w-full p-3  border border-gray-100"
                    type="text"
                    placeholder="Caretaker name"
                    {...register('caretaker', {
                        required: 'Caretaker name is mandatory'
                    })}
                />
                    { errors.caretaker && <Error>{errors.caretaker?.message}</Error>}
              </div>

            <div className="mb-5">
              <label htmlFor="email" className="text-sm uppercase font-bold">
                  Email 
              </label>
              <input  
                  id="email"
                  className="w-full p-3  border border-gray-100"
                  type="email"
                  placeholder="Registration Email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Email invalid'
                    }
                  })} 
              />
                { errors.email && <Error>{errors.email?.message}</Error>}
            </div>

            <div className="mb-5">
                <label htmlFor="date" className="text-sm uppercase font-bold">
                    Registration date
                </label>
                <input  
                    id="date"
                    className="w-full p-3  border border-gray-100"
                    type="date"
                    {...register("date", {
                    required: "Date is required"
                  })} 
              />
                { errors.date && <Error>{errors.date?.message}</Error>}
            </div>
            
            <div className="mb-5">
                <label htmlFor="symptoms" className="text-sm uppercase font-bold">
                Symptoms
                </label>
                <textarea  
                    id="symptoms"
                    className="w-full p-3  border border-gray-100"
                    placeholder="Patient symptoms"
                    {...register("symptoms", {
                        required: "Symptoms are required"
                    })} 
                ></textarea>
                { errors.symptoms && <Error>{errors.symptoms?.message}</Error>}
            </div>

            <input
                type="submit"
                className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
                value='Save Patient'
            />
        </form> 
    </div>
  )
}