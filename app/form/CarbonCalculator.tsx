// components/form/CarbonCalculator.tsx
"use client";
import { useCarbonForm } from './useCarbonForm';
import CarbonFootprintForm from './carbonFootprintForm';

export default function CarbonCalculator() {
    const {
        activeStep,
        formValues,
        handleUpdateStep,
        updateFormValue,
        handleFormSubmit,
    } = useCarbonForm();

    return (
        <CarbonFootprintForm
            activeStep={activeStep}
            onUpdateStep={handleUpdateStep}
            formValues={formValues}
            onUpdateFormValue={updateFormValue}
            onSubmit={handleFormSubmit}
        />
    );
}