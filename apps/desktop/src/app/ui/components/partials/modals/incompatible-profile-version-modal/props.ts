import type {AppServicesForSvelte} from '~/app/types';

export interface IncompatibleProfileVersionModalProps {
    readonly services: Pick<AppServicesForSvelte, 'electron'>;
}
