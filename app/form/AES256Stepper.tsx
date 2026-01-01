// components/form/ChakraStepper.tsx
"use client";
import { StepsRoot, StepsList, StepsItem } from '@/components/ui/steps';
import { Box } from '@chakra-ui/react';

interface CustomStepperProps {
    steps: { label: string; description: string }[];
    activeStep: number;
    onStepClick: (stepIndex: number) => void;
}

// We can continue to use the same component name and props for a seamless replacement.
export default function ChakraStepper({ steps, activeStep, onStepClick }: CustomStepperProps) {
    return (
        // The Box component provides a margin-bottom, similar to the old implementation.
        <Box mb="xl">
            <StepsRoot
                // The color scheme aligns with your app's theme.
                colorScheme="green"
                step={activeStep}
                // The 'onClickStep' prop is a perfect match for our 'onStepClick' handler.
                // Note: This might need to be implemented differently based on the actual API
                // onClickStep={(step: number) => onStepClick(step)}
                // The 'activeStep' prop controls the current highlighted step.
                // activeStep={activeStep}
                // Responsive styling for smaller screens
                // responsive={false}
                // Adds a subtle line between steps
                // variant='circles-alt'
            >
                <StepsList>
                    {steps.map(({ label, description }, index) => (
                        <StepsItem
                            key={label}
                            index={index}
                            title={label}
                            description={description}
                            // Add click handler and active state
                            onClick={() => onStepClick(index)}
                            // This might need adjustment based on the actual StepsItem API
                        />
                    ))}
                </StepsList>
            </StepsRoot>
        </Box>
    );
}