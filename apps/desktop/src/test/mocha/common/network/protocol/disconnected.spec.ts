import {expect} from 'chai';

import {CloseCode} from '~/common/enum';
import {showDisconnectedDialogIfDisconnected} from '~/common/network/protocol/disconnected';
import {VolatileProtocolStateBackend} from '~/common/network/protocol/volatile-protocol-state';
import type {SystemDialog, SystemDialogService} from '~/common/system-dialog';
import type {Remote} from '~/common/utils/endpoint';
import {TestLoggerFactory} from '~/test/mocha/common/backend-mocks';

const log = new TestLoggerFactory('disconnected').logger('test');

function makeServices(): {
    readonly services: Parameters<typeof showDisconnectedDialogIfDisconnected>[0];
    readonly volatileProtocolState: VolatileProtocolStateBackend;
    readonly openedOnce: SystemDialog[];
} {
    const openedOnce: SystemDialog[] = [];
    const systemDialog = {
        open: () => {
            throw new Error('Expected openOnce to be used');
        },
        // eslint-disable-next-line @typescript-eslint/require-await
        openOnce: async (dialog: SystemDialog) => {
            openedOnce.push(dialog);
            return {closed: new Promise(() => {}), setProgress: () => {}};
        },
    } as unknown as Remote<SystemDialogService>;
    const volatileProtocolState = new VolatileProtocolStateBackend();
    return {services: {systemDialog, volatileProtocolState}, volatileProtocolState, openedOnce};
}

/**
 * Device dropped guard tests.
 */
export function run(): void {
    describe('showDisconnectedDialogIfDisconnected', function () {
        it('does nothing if the device was not dropped', function () {
            const {services, openedOnce} = makeServices();
            expect(showDisconnectedDialogIfDisconnected(services)).to.be.false;
            expect(openedOnce).to.be.empty;
        });

        const cases: [
            description: string,
            args: Parameters<VolatileProtocolStateBackend['handleDeviceDrop']>,
            expected: SystemDialog,
        ][] = [
            [
                'dropped while connected',
                [CloseCode.DEVICE_DROPPED, false, true, log],
                {type: 'connection-error', context: {error: 'client-was-dropped'}},
            ],
            [
                'dropped while offline',
                [CloseCode.EXPECTED_DEVICE_SLOT_STATE_MISMATCH, false, true, log],
                {type: 'connection-error', context: {error: 'client-was-dropped'}},
            ],
            [
                'slot state mismatch without ever having connected',
                [CloseCode.EXPECTED_DEVICE_SLOT_STATE_MISMATCH, false, false, log],
                {type: 'connection-error', context: {error: 'device-slot-state-mismatch'}},
            ],
            [
                'unrecoverable state',
                [CloseCode.DEVICE_DROPPED, true, false, log],
                {type: 'unrecoverable-state'},
            ],
        ];
        for (const [description, args, expected] of cases) {
            it(`shows the matching dialog every time if dropped (${description})`, function () {
                const {services, volatileProtocolState, openedOnce} = makeServices();
                volatileProtocolState.handleDeviceDrop(...args);

                expect(volatileProtocolState.disconnectedState).to.deep.equal(expected);
                expect(showDisconnectedDialogIfDisconnected(services)).to.be.true;
                expect(showDisconnectedDialogIfDisconnected(services)).to.be.true;
                expect(openedOnce).to.deep.equal([expected, expected]);
            });
        }

        it('shows the server alert every time if the server disallowed reconnecting', function () {
            const {services, volatileProtocolState, openedOnce} = makeServices();
            volatileProtocolState.handleCloseError('Nope');

            const expected: SystemDialog = {type: 'server-alert', context: {text: 'Nope'}};
            expect(showDisconnectedDialogIfDisconnected(services)).to.be.true;
            expect(showDisconnectedDialogIfDisconnected(services)).to.be.true;
            expect(openedOnce).to.deep.equal([expected, expected]);
        });
    });
}
