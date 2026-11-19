import type {ServicesForBackend} from '~/common/backend';
import {assertUnreachable} from '~/common/utils/assert';

/**
 * Show the dialog informing the user that this device was permanently disconnected (i.e. it was
 * dropped from the multi-device group or the server disallowed reconnecting) during this session,
 * unless the dialog is already open.
 *
 * Use this as a guard before any user action that would send something: Once disconnected, these
 * actions can never complete and would leave local state that the other parties never received.
 *
 * @returns `true` if the device was disconnected, i.e. the caller must abort the action.
 */
export function showDisconnectedDialogIfDisconnected(
    services: Pick<ServicesForBackend, 'systemDialog' | 'volatileProtocolState'>,
): boolean {
    const dialog = services.volatileProtocolState.disconnectedState;
    if (dialog === undefined) {
        return false;
    }
    services.systemDialog.openOnce(dialog).catch(assertUnreachable);
    return true;
}
