import { create } from "zustand";
import type { DraftPatient, Patient } from "./types";
import { createJSONStorage, devtools, persist } from 'zustand/middleware'

type PatientState = {
    patients: Patient[];
    activeId: Patient['id'] ;
    addPatient: (patient: DraftPatient) => void;
    deletePatient: (id: Patient['id']) => void;
    getPatiendById: (id: Patient['id']) => void;
    updatePatient: (updatedPatient: DraftPatient) => void;
}

const createPatient = (patient: DraftPatient): Patient => ({
    ...patient,
    id: crypto.randomUUID()
});

export const usePatientStore = create<PatientState>()(
    devtools(
        persist((set) => ({
        patients: [],
        activeId: '',
        addPatient: (patient: DraftPatient) => {
            set((state) => ({
                patients: [
                    ...state.patients,
                    createPatient(patient)
                ]
            }));
        },
        deletePatient: (id: Patient['id']) => {
            set((state) => ({
                patients: state.patients.filter(patient => patient.id !== id)
            }));
        },
        getPatiendById: (id: Patient['id']) => {
            set(() => ({
                activeId: id
            }));
        },
        updatePatient: (updatedPatient: DraftPatient) => {
            set((state) => ({
                patients: state.patients.map(patient => 
                    patient.id === state.activeId ? { id: state.activeId, ...updatedPatient } : patient
                ),
                activeId: ''
            }));
        }
    }), {
        name: 'patient-storage',
        storage: createJSONStorage(() => sessionStorage)
    }
)));