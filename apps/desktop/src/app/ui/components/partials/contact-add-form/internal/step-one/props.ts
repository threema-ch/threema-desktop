import type {IdentityFieldError} from '~/app/ui/components/partials/contact-add-form/types';

/**
 * Props accepted by the `StepOne` component.
 */
export interface StepOneProps {
    readonly identity: string;
    readonly identityFieldError: IdentityFieldError | undefined;
    readonly onclickcancel: (event: MouseEvent) => void;
    readonly onclickformcancel?: (event: MouseEvent) => void;
    readonly onformcontinue?: () => void;
}
