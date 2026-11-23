import * as v from '@badrap/valita';

import {AnimatedImageMode, AnimatedImageModeUtils} from '~/common/enum';
import * as proto from '~/common/internal-protobuf/settings';
import type {AutoDownload} from '~/common/model/settings/media';
import type {SettingsCategoryCodec} from '~/common/settings';
import {unreachable} from '~/common/utils/assert';

export const RESTRICTED_DOWNLOAD_SIZE_IN_MB = 10;

function simplifyAutoDownload(
    autoDownload: proto.MediaSettings_AutoDownload,
): AutoDownload | undefined {
    if (autoDownload.policy === undefined) {
        return undefined;
    }

    switch (autoDownload.policy.$case) {
        case 'off':
            return {on: false};
        case 'on':
            return {on: true, limitInMb: autoDownload.policy.on.limitInMb};

        default:
            return unreachable(autoDownload.policy);
    }
}

const MEDIA_SETTINGS_SCHEMA = v
    .object({
        autoDownload: v
            .record()
            // Note: The value is a decoded protobuf message (with all fields set), so only
            //       check that it is an object here.
            .map((value) =>
                simplifyAutoDownload(value as unknown as proto.MediaSettings_AutoDownload),
            )
            .optional<AutoDownload>(() => ({on: false})),
        animatedImageMode: v
            .number()
            .map((value) => AnimatedImageModeUtils.fromNumber(value))
            .optional(() => AnimatedImageMode.LOOP),
        videoQuality: v
            .number()
            .chain((quality) => {
                const castedQuality = quality as proto.MediaSettings_VideoQuality;
                switch (castedQuality) {
                    case proto.MediaSettings_VideoQuality.LOW:
                    case proto.MediaSettings_VideoQuality.MEDIUM:
                    case proto.MediaSettings_VideoQuality.HIGH:
                        return v.ok(castedQuality);
                    case proto.MediaSettings_VideoQuality.UNRECOGNIZED:
                        // Fallback to the default high setting.
                        return v.ok(proto.MediaSettings_VideoQuality.HIGH);
                    default:
                        return v.err(unreachable(castedQuality));
                }
            })
            .optional(() => proto.MediaSettings_VideoQuality.HIGH),
    })
    .rest(v.unknown());

export type MediaSettings = v.Infer<typeof MEDIA_SETTINGS_SCHEMA>;

export const MEDIA_SETTINGS_CODEC: SettingsCategoryCodec<'media'> = {
    encode: (settings) => {
        // Convert `settings.autoDownload` to its protobuf representation
        let autoDownload: proto.MediaSettings['autoDownload'];
        if (settings.autoDownload.on) {
            autoDownload = {
                policy: {
                    $case: 'on',
                    on: {
                        on: proto.Unit,
                        limitInMb: settings.autoDownload.limitInMb,
                    },
                },
            };
        } else {
            autoDownload = {policy: {$case: 'off', off: proto.Unit}};
        }

        return proto.MediaSettings.encode({
            autoDownload,
            animatedImageMode: settings.animatedImageMode,
            videoQuality: settings.videoQuality,
        }).finish();
    },
    decode: (encoded) => MEDIA_SETTINGS_SCHEMA.parse(proto.MediaSettings.decode(encoded)),
} as const;
