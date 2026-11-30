import type {StepTwoProps} from '~/app/ui/components/partials/contact-add-form/internal/step-two/props';

export type CurrentStep = StepOne | StepTwo;

interface StepOne {
    readonly step: 'step-one';
}

interface StepTwo {
    readonly step: 'step-two';
    readonly contact: StepTwoProps['contact'];
}

/**
 * Error of the identity field in the first step.
 */
export interface IdentityFieldError {
    /**
     * Kind of the error.
     */
    readonly type: 'already-added' | 'not-found' | 'own-identity' | 'validation-failed';
    readonly message: string;
}
