import type Long from "long";
import type * as types from "@threema/protocol/types";
import type * as tag from "./tag";
import * as $protobuf from "protobufjs";
/** Namespace common. */
export namespace common {
    /**
     * Properties of a Unit.
     * @deprecated Use common.Unit.$Properties instead.
     */
    interface IUnit extends common.Unit.$Properties {
    }
    type UnitEncodable = types.WeakOpaque<IUnit, {
        readonly UnitEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Unit. */
    class Unit {
        /**
         * Constructs a new Unit.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.Unit.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified Unit message. Does not implicitly {@link common.Unit.verify|verify} messages.
         * @param message Unit message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.UnitEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Unit message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.Unit & common.Unit.$Shape} Unit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.Unit & common.Unit.$Shape;
    }
    namespace Unit {
        /** Properties of a Unit. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Unit. */
        type $Shape = common.Unit.$Properties;
    }
    /**
     * Properties of a Blob.
     * @deprecated Use common.Blob.$Properties instead.
     */
    interface IBlob extends common.Blob.$Properties {
    }
    type BlobEncodable = types.WeakOpaque<IBlob, {
        readonly BlobEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Blob. */
    class Blob {
        /**
         * Constructs a new Blob.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.Blob.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Blob id. */
        id: Uint8Array;
        /** Blob nonce. */
        nonce: Uint8Array;
        /** Blob key. */
        key: Uint8Array;
        /** Blob uploadedAt. */
        uploadedAt: Long;
        /**
         * Encodes the specified Blob message. Does not implicitly {@link common.Blob.verify|verify} messages.
         * @param message Blob message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.BlobEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Blob message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.Blob & common.Blob.$Shape} Blob
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.Blob & common.Blob.$Shape;
    }
    namespace Blob {
        /** Properties of a Blob. */
        interface $Properties {
            /** Blob id */
            id?: (Uint8Array | null);
            /** Blob nonce */
            nonce?: (Uint8Array | null);
            /** Blob key */
            key?: (Uint8Array | null);
            /** Blob uploadedAt */
            uploadedAt?: (Long | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Blob. */
        type $Shape = common.Blob.$Properties;
    }
    /**
     * Properties of a BlobData.
     * @deprecated Use common.BlobData.$Properties instead.
     */
    interface IBlobData extends common.BlobData.$Properties {
    }
    type BlobDataEncodable = types.WeakOpaque<IBlobData, {
        readonly BlobDataEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a BlobData. */
    class BlobData {
        /**
         * Constructs a new BlobData.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.BlobData.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** BlobData id. */
        id: Uint8Array;
        /** BlobData data. */
        data: Uint8Array;
        /**
         * Encodes the specified BlobData message. Does not implicitly {@link common.BlobData.verify|verify} messages.
         * @param message BlobData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.BlobDataEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a BlobData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.BlobData & common.BlobData.$Shape} BlobData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.BlobData & common.BlobData.$Shape;
    }
    namespace BlobData {
        /** Properties of a BlobData. */
        interface $Properties {
            /** BlobData id */
            id?: (Uint8Array | null);
            /** BlobData data */
            data?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a BlobData. */
        type $Shape = common.BlobData.$Properties;
    }
    /**
     * Properties of an Image.
     * @deprecated Use common.Image.$Properties instead.
     */
    interface IImage extends common.Image.$Properties {
    }
    type ImageEncodable = types.WeakOpaque<IImage, {
        readonly ImageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an Image. */
    class Image {
        /**
         * Constructs a new Image.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.Image.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Image type. */
        type: common.Image.Type;
        /** Image blob. */
        blob?: (common.Blob | null);
        /**
         * Encodes the specified Image message. Does not implicitly {@link common.Image.verify|verify} messages.
         * @param message Image message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.ImageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an Image message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.Image & common.Image.$Shape} Image
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.Image & common.Image.$Shape;
    }
    namespace Image {
        /** Properties of an Image. */
        interface $Properties {
            /** Image type */
            type?: (common.Image.Type | null);
            /** Image blob */
            blob?: (common.Blob | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an Image. */
        type $Shape = common.Image.$Properties;
        /** Type enum. */
        enum Type {
            /** JPEG value */
            JPEG = 0
        }
    }
    /**
     * Properties of a GroupIdentity.
     * @deprecated Use common.GroupIdentity.$Properties instead.
     */
    interface IGroupIdentity extends common.GroupIdentity.$Properties {
    }
    type GroupIdentityEncodable = types.WeakOpaque<IGroupIdentity, {
        readonly GroupIdentityEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a GroupIdentity. */
    class GroupIdentity {
        /**
         * Constructs a new GroupIdentity.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.GroupIdentity.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** GroupIdentity groupId. */
        groupId: Long;
        /** GroupIdentity creatorIdentity. */
        creatorIdentity: string;
        /**
         * Encodes the specified GroupIdentity message. Does not implicitly {@link common.GroupIdentity.verify|verify} messages.
         * @param message GroupIdentity message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.GroupIdentityEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a GroupIdentity message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.GroupIdentity & common.GroupIdentity.$Shape} GroupIdentity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.GroupIdentity & common.GroupIdentity.$Shape;
    }
    namespace GroupIdentity {
        /** Properties of a GroupIdentity. */
        interface $Properties {
            /** GroupIdentity groupId */
            groupId?: (Long | null);
            /** GroupIdentity creatorIdentity */
            creatorIdentity?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a GroupIdentity. */
        type $Shape = common.GroupIdentity.$Properties;
    }
    /**
     * Properties of a DeltaImage.
     * @deprecated Use common.DeltaImage.$Properties instead.
     */
    interface IDeltaImage extends common.DeltaImage.$Properties {
    }
    type DeltaImageEncodable = types.WeakOpaque<IDeltaImage, {
        readonly DeltaImageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DeltaImage. */
    class DeltaImage {
        /**
         * Constructs a new DeltaImage.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.DeltaImage.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DeltaImage removed. */
        removed?: (common.Unit | null);
        /** DeltaImage updated. */
        updated?: (common.Image | null);
        /** DeltaImage image. */
        image?: ("removed" | "updated");
        /**
         * Encodes the specified DeltaImage message. Does not implicitly {@link common.DeltaImage.verify|verify} messages.
         * @param message DeltaImage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.DeltaImageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DeltaImage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.DeltaImage & common.DeltaImage.$Shape} DeltaImage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.DeltaImage & common.DeltaImage.$Shape;
    }
    namespace DeltaImage {
        /** Properties of a DeltaImage. */
        interface $Properties {
            /** DeltaImage removed */
            removed?: (common.Unit | null);
            /** DeltaImage updated */
            updated?: (common.Image | null);
            /** DeltaImage image */
            image?: ("removed" | "updated");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a DeltaImage. */
        type $Shape = {
            removed?: common.Unit.$Shape | null;
            updated?: common.Image.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            image?: undefined;
            removed?: null;
            updated?: null;
        } | {
            image?: "removed";
            removed: common.Unit.$Shape;
            updated?: null;
        } | {
            image?: "updated";
            removed?: null;
            updated: common.Image.$Shape;
        }));
    }
    /**
     * Properties of a Timespan.
     * @deprecated Use common.Timespan.$Properties instead.
     */
    interface ITimespan extends common.Timespan.$Properties {
    }
    type TimespanEncodable = types.WeakOpaque<ITimespan, {
        readonly TimespanEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Timespan. */
    class Timespan {
        /**
         * Constructs a new Timespan.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.Timespan.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Timespan from. */
        from: Long;
        /** Timespan to. */
        to: Long;
        /**
         * Encodes the specified Timespan message. Does not implicitly {@link common.Timespan.verify|verify} messages.
         * @param message Timespan message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.TimespanEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Timespan message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.Timespan & common.Timespan.$Shape} Timespan
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.Timespan & common.Timespan.$Shape;
    }
    namespace Timespan {
        /** Properties of a Timespan. */
        interface $Properties {
            /** Timespan from */
            from?: (Long | null);
            /** Timespan to */
            to?: (Long | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Timespan. */
        type $Shape = common.Timespan.$Properties;
    }
    /**
     * Properties of an Identities.
     * @deprecated Use common.Identities.$Properties instead.
     */
    interface IIdentities extends common.Identities.$Properties {
    }
    type IdentitiesEncodable = types.WeakOpaque<IIdentities, {
        readonly IdentitiesEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an Identities. */
    class Identities {
        /**
         * Constructs a new Identities.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.Identities.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Identities identities. */
        identities: readonly string[];
        /**
         * Encodes the specified Identities message. Does not implicitly {@link common.Identities.verify|verify} messages.
         * @param message Identities message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.IdentitiesEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an Identities message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.Identities & common.Identities.$Shape} Identities
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.Identities & common.Identities.$Shape;
    }
    namespace Identities {
        /** Properties of an Identities. */
        interface $Properties {
            /** Identities identities */
            identities?: (readonly string[] | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an Identities. */
        type $Shape = common.Identities.$Properties;
    }
    /**
     * Properties of a Resolution.
     * @deprecated Use common.Resolution.$Properties instead.
     */
    interface IResolution extends common.Resolution.$Properties {
    }
    type ResolutionEncodable = types.WeakOpaque<IResolution, {
        readonly ResolutionEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Resolution. */
    class Resolution {
        /**
         * Constructs a new Resolution.
         * @param [properties] Properties to set
         */
        constructor(properties?: common.Resolution.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Resolution width. */
        width: number;
        /** Resolution height. */
        height: number;
        /**
         * Encodes the specified Resolution message. Does not implicitly {@link common.Resolution.verify|verify} messages.
         * @param message Resolution message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: common.ResolutionEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Resolution message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {common.Resolution & common.Resolution.$Shape} Resolution
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): common.Resolution & common.Resolution.$Shape;
    }
    namespace Resolution {
        /** Properties of a Resolution. */
        interface $Properties {
            /** Resolution width */
            width?: (number | null);
            /** Resolution height */
            height?: (number | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Resolution. */
        type $Shape = common.Resolution.$Properties;
    }
    /** CspFeatureMaskFlag enum. */
    enum CspFeatureMaskFlag {
        /** NONE value */
        NONE = 0,
        /** VOICE_MESSAGE_SUPPORT value */
        VOICE_MESSAGE_SUPPORT = 1,
        /** GROUP_SUPPORT value */
        GROUP_SUPPORT = 2,
        /** POLL_SUPPORT value */
        POLL_SUPPORT = 4,
        /** FILE_MESSAGE_SUPPORT value */
        FILE_MESSAGE_SUPPORT = 8,
        /** O2O_AUDIO_CALL_SUPPORT value */
        O2O_AUDIO_CALL_SUPPORT = 16,
        /** O2O_VIDEO_CALL_SUPPORT value */
        O2O_VIDEO_CALL_SUPPORT = 32,
        /** FORWARD_SECURITY_SUPPORT value */
        FORWARD_SECURITY_SUPPORT = 64,
        /** GROUP_CALL_SUPPORT value */
        GROUP_CALL_SUPPORT = 128,
        /** EDIT_MESSAGE_SUPPORT value */
        EDIT_MESSAGE_SUPPORT = 256,
        /** DELETE_MESSAGE_SUPPORT value */
        DELETE_MESSAGE_SUPPORT = 512,
        /** REACTION_SUPPORT value */
        REACTION_SUPPORT = 1024
    }
    /** CspE2eMessageType enum. */
    enum CspE2eMessageType {
        /** _INVALID_TYPE value */
        _INVALID_TYPE = 0,
        /** EMPTY value */
        EMPTY = 252,
        /** TEXT value */
        TEXT = 1,
        /** DEPRECATED_IMAGE value */
        DEPRECATED_IMAGE = 2,
        /** LOCATION value */
        LOCATION = 16,
        /** DEPRECATED_AUDIO value */
        DEPRECATED_AUDIO = 20,
        /** DEPRECATED_VIDEO value */
        DEPRECATED_VIDEO = 19,
        /** FILE value */
        FILE = 23,
        /** POLL_SETUP value */
        POLL_SETUP = 21,
        /** POLL_VOTE value */
        POLL_VOTE = 22,
        /** CALL_OFFER value */
        CALL_OFFER = 96,
        /** CALL_ANSWER value */
        CALL_ANSWER = 97,
        /** CALL_ICE_CANDIDATE value */
        CALL_ICE_CANDIDATE = 98,
        /** CALL_HANGUP value */
        CALL_HANGUP = 99,
        /** CALL_RINGING value */
        CALL_RINGING = 100,
        /** DELIVERY_RECEIPT value */
        DELIVERY_RECEIPT = 128,
        /** TYPING_INDICATOR value */
        TYPING_INDICATOR = 144,
        /** REACTION value */
        REACTION = 130,
        /** EDIT_MESSAGE value */
        EDIT_MESSAGE = 145,
        /** DELETE_MESSAGE value */
        DELETE_MESSAGE = 146,
        /** CONTACT_SET_PROFILE_PICTURE value */
        CONTACT_SET_PROFILE_PICTURE = 24,
        /** CONTACT_DELETE_PROFILE_PICTURE value */
        CONTACT_DELETE_PROFILE_PICTURE = 25,
        /** CONTACT_REQUEST_PROFILE_PICTURE value */
        CONTACT_REQUEST_PROFILE_PICTURE = 26,
        /** GROUP_SETUP value */
        GROUP_SETUP = 74,
        /** GROUP_NAME value */
        GROUP_NAME = 75,
        /** GROUP_LEAVE value */
        GROUP_LEAVE = 76,
        /** GROUP_SET_PROFILE_PICTURE value */
        GROUP_SET_PROFILE_PICTURE = 80,
        /** GROUP_DELETE_PROFILE_PICTURE value */
        GROUP_DELETE_PROFILE_PICTURE = 84,
        /** GROUP_SYNC_REQUEST value */
        GROUP_SYNC_REQUEST = 81,
        /** GROUP_CALL_START value */
        GROUP_CALL_START = 79,
        /** GROUP_TEXT value */
        GROUP_TEXT = 65,
        /** GROUP_LOCATION value */
        GROUP_LOCATION = 66,
        /** GROUP_IMAGE value */
        GROUP_IMAGE = 67,
        /** GROUP_AUDIO value */
        GROUP_AUDIO = 69,
        /** GROUP_VIDEO value */
        GROUP_VIDEO = 68,
        /** GROUP_FILE value */
        GROUP_FILE = 70,
        /** GROUP_POLL_SETUP value */
        GROUP_POLL_SETUP = 82,
        /** GROUP_POLL_VOTE value */
        GROUP_POLL_VOTE = 83,
        /** GROUP_DELIVERY_RECEIPT value */
        GROUP_DELIVERY_RECEIPT = 129,
        /** GROUP_EDIT_MESSAGE value */
        GROUP_EDIT_MESSAGE = 147,
        /** GROUP_DELETE_MESSAGE value */
        GROUP_DELETE_MESSAGE = 148,
        /** GROUP_REACTION value */
        GROUP_REACTION = 131,
        /** FORWARD_SECURITY_ENVELOPE value */
        FORWARD_SECURITY_ENVELOPE = 160,
        /** WORK_SYNC_DELTA value */
        WORK_SYNC_DELTA = 253,
        /** WEB_SESSION_RESUME value */
        WEB_SESSION_RESUME = 254
    }
}
/** Namespace csp_e2e_fs. */
export namespace csp_e2e_fs {
    /** Version enum. */
    enum Version {
        /** UNSPECIFIED value */
        UNSPECIFIED = 0,
        /** V1_0 value */
        V1_0 = 256,
        /** V1_1 value */
        V1_1 = 257,
        /** V1_2 value */
        V1_2 = 258
    }
    /**
     * Properties of a VersionRange.
     * @deprecated Use csp_e2e_fs.VersionRange.$Properties instead.
     */
    interface IVersionRange extends csp_e2e_fs.VersionRange.$Properties {
    }
    type VersionRangeEncodable = types.WeakOpaque<IVersionRange, {
        readonly VersionRangeEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a VersionRange. */
    class VersionRange {
        /**
         * Constructs a new VersionRange.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e_fs.VersionRange.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** VersionRange min. */
        min: number;
        /** VersionRange max. */
        max: number;
        /**
         * Encodes the specified VersionRange message. Does not implicitly {@link csp_e2e_fs.VersionRange.verify|verify} messages.
         * @param message VersionRange message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e_fs.VersionRangeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a VersionRange message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e_fs.VersionRange & csp_e2e_fs.VersionRange.$Shape} VersionRange
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e_fs.VersionRange & csp_e2e_fs.VersionRange.$Shape;
    }
    namespace VersionRange {
        /** Properties of a VersionRange. */
        interface $Properties {
            /** VersionRange min */
            min?: (number | null);
            /** VersionRange max */
            max?: (number | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a VersionRange. */
        type $Shape = csp_e2e_fs.VersionRange.$Properties;
    }
    /**
     * Properties of an Envelope.
     * @deprecated Use csp_e2e_fs.Envelope.$Properties instead.
     */
    interface IEnvelope extends csp_e2e_fs.Envelope.$Properties {
    }
    type EnvelopeEncodable = types.WeakOpaque<IEnvelope, {
        readonly EnvelopeEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an Envelope. */
    class Envelope {
        /**
         * Constructs a new Envelope.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e_fs.Envelope.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Envelope sessionId. */
        sessionId: Uint8Array;
        /** Envelope init. */
        init?: (csp_e2e_fs.Init | null);
        /** Envelope accept. */
        accept?: (csp_e2e_fs.Accept | null);
        /** Envelope reject. */
        reject?: (csp_e2e_fs.Reject | null);
        /** Envelope terminate. */
        terminate?: (csp_e2e_fs.Terminate | null);
        /** Envelope encapsulated. */
        encapsulated?: (csp_e2e_fs.Encapsulated | null);
        /** Envelope content. */
        content?: ("init" | "accept" | "reject" | "terminate" | "encapsulated");
        /**
         * Encodes the specified Envelope message. Does not implicitly {@link csp_e2e_fs.Envelope.verify|verify} messages.
         * @param message Envelope message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e_fs.EnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an Envelope message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e_fs.Envelope & csp_e2e_fs.Envelope.$Shape} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e_fs.Envelope & csp_e2e_fs.Envelope.$Shape;
    }
    namespace Envelope {
        /** Properties of an Envelope. */
        interface $Properties {
            /** Envelope sessionId */
            sessionId?: (Uint8Array | null);
            /** Envelope init */
            init?: (csp_e2e_fs.Init | null);
            /** Envelope accept */
            accept?: (csp_e2e_fs.Accept | null);
            /** Envelope reject */
            reject?: (csp_e2e_fs.Reject | null);
            /** Envelope terminate */
            terminate?: (csp_e2e_fs.Terminate | null);
            /** Envelope encapsulated */
            encapsulated?: (csp_e2e_fs.Encapsulated | null);
            /** Envelope content */
            content?: ("init" | "accept" | "reject" | "terminate" | "encapsulated");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of an Envelope. */
        type $Shape = {
            sessionId?: Uint8Array | null;
            init?: csp_e2e_fs.Init.$Shape | null;
            accept?: csp_e2e_fs.Accept.$Shape | null;
            reject?: csp_e2e_fs.Reject.$Shape | null;
            terminate?: csp_e2e_fs.Terminate.$Shape | null;
            encapsulated?: csp_e2e_fs.Encapsulated.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            content?: undefined;
            init?: null;
            accept?: null;
            reject?: null;
            terminate?: null;
            encapsulated?: null;
        } | {
            content?: "init";
            init: csp_e2e_fs.Init.$Shape;
            accept?: null;
            reject?: null;
            terminate?: null;
            encapsulated?: null;
        } | {
            content?: "accept";
            init?: null;
            accept: csp_e2e_fs.Accept.$Shape;
            reject?: null;
            terminate?: null;
            encapsulated?: null;
        } | {
            content?: "reject";
            init?: null;
            accept?: null;
            reject: csp_e2e_fs.Reject.$Shape;
            terminate?: null;
            encapsulated?: null;
        } | {
            content?: "terminate";
            init?: null;
            accept?: null;
            reject?: null;
            terminate: csp_e2e_fs.Terminate.$Shape;
            encapsulated?: null;
        } | {
            content?: "encapsulated";
            init?: null;
            accept?: null;
            reject?: null;
            terminate?: null;
            encapsulated: csp_e2e_fs.Encapsulated.$Shape;
        }));
    }
    /**
     * Properties of an Init.
     * @deprecated Use csp_e2e_fs.Init.$Properties instead.
     */
    interface IInit extends csp_e2e_fs.Init.$Properties {
    }
    type InitEncodable = types.WeakOpaque<IInit, {
        readonly InitEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an Init. */
    class Init {
        /**
         * Constructs a new Init.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e_fs.Init.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Init supportedVersion. */
        supportedVersion?: (csp_e2e_fs.VersionRange | null);
        /** Init fssk. */
        fssk: Uint8Array;
        /**
         * Encodes the specified Init message. Does not implicitly {@link csp_e2e_fs.Init.verify|verify} messages.
         * @param message Init message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e_fs.InitEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an Init message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e_fs.Init & csp_e2e_fs.Init.$Shape} Init
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e_fs.Init & csp_e2e_fs.Init.$Shape;
    }
    namespace Init {
        /** Properties of an Init. */
        interface $Properties {
            /** Init supportedVersion */
            supportedVersion?: (csp_e2e_fs.VersionRange | null);
            /** Init fssk */
            fssk?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an Init. */
        type $Shape = csp_e2e_fs.Init.$Properties;
    }
    /**
     * Properties of an Accept.
     * @deprecated Use csp_e2e_fs.Accept.$Properties instead.
     */
    interface IAccept extends csp_e2e_fs.Accept.$Properties {
    }
    type AcceptEncodable = types.WeakOpaque<IAccept, {
        readonly AcceptEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an Accept. */
    class Accept {
        /**
         * Constructs a new Accept.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e_fs.Accept.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Accept supportedVersion. */
        supportedVersion?: (csp_e2e_fs.VersionRange | null);
        /** Accept fssk. */
        fssk: Uint8Array;
        /**
         * Encodes the specified Accept message. Does not implicitly {@link csp_e2e_fs.Accept.verify|verify} messages.
         * @param message Accept message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e_fs.AcceptEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an Accept message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e_fs.Accept & csp_e2e_fs.Accept.$Shape} Accept
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e_fs.Accept & csp_e2e_fs.Accept.$Shape;
    }
    namespace Accept {
        /** Properties of an Accept. */
        interface $Properties {
            /** Accept supportedVersion */
            supportedVersion?: (csp_e2e_fs.VersionRange | null);
            /** Accept fssk */
            fssk?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an Accept. */
        type $Shape = csp_e2e_fs.Accept.$Properties;
    }
    /**
     * Properties of a Reject.
     * @deprecated Use csp_e2e_fs.Reject.$Properties instead.
     */
    interface IReject extends csp_e2e_fs.Reject.$Properties {
    }
    type RejectEncodable = types.WeakOpaque<IReject, {
        readonly RejectEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Reject. */
    class Reject {
        /**
         * Constructs a new Reject.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e_fs.Reject.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Reject messageId. */
        messageId: Long;
        /** Reject groupIdentity. */
        groupIdentity?: (common.GroupIdentity | null);
        /** Reject cause. */
        cause: csp_e2e_fs.Reject.Cause;
        /**
         * Encodes the specified Reject message. Does not implicitly {@link csp_e2e_fs.Reject.verify|verify} messages.
         * @param message Reject message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e_fs.RejectEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Reject message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e_fs.Reject & csp_e2e_fs.Reject.$Shape} Reject
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e_fs.Reject & csp_e2e_fs.Reject.$Shape;
    }
    namespace Reject {
        /** Properties of a Reject. */
        interface $Properties {
            /** Reject messageId */
            messageId?: (Long | null);
            /** Reject groupIdentity */
            groupIdentity?: (common.GroupIdentity | null);
            /** Reject cause */
            cause?: (csp_e2e_fs.Reject.Cause | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Reject. */
        type $Shape = csp_e2e_fs.Reject.$Properties;
        /** Cause enum. */
        enum Cause {
            /** STATE_MISMATCH value */
            STATE_MISMATCH = 0,
            /** UNKNOWN_SESSION value */
            UNKNOWN_SESSION = 1,
            /** DISABLED_BY_LOCAL value */
            DISABLED_BY_LOCAL = 2
        }
    }
    /**
     * Properties of a Terminate.
     * @deprecated Use csp_e2e_fs.Terminate.$Properties instead.
     */
    interface ITerminate extends csp_e2e_fs.Terminate.$Properties {
    }
    type TerminateEncodable = types.WeakOpaque<ITerminate, {
        readonly TerminateEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Terminate. */
    class Terminate {
        /**
         * Constructs a new Terminate.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e_fs.Terminate.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Terminate cause. */
        cause: csp_e2e_fs.Terminate.Cause;
        /**
         * Encodes the specified Terminate message. Does not implicitly {@link csp_e2e_fs.Terminate.verify|verify} messages.
         * @param message Terminate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e_fs.TerminateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Terminate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e_fs.Terminate & csp_e2e_fs.Terminate.$Shape} Terminate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e_fs.Terminate & csp_e2e_fs.Terminate.$Shape;
    }
    namespace Terminate {
        /** Properties of a Terminate. */
        interface $Properties {
            /** Terminate cause */
            cause?: (csp_e2e_fs.Terminate.Cause | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Terminate. */
        type $Shape = csp_e2e_fs.Terminate.$Properties;
        /** Cause enum. */
        enum Cause {
            /** UNKNOWN_SESSION value */
            UNKNOWN_SESSION = 0,
            /** RESET value */
            RESET = 1,
            /** DISABLED_BY_LOCAL value */
            DISABLED_BY_LOCAL = 2,
            /** DISABLED_BY_REMOTE value */
            DISABLED_BY_REMOTE = 3
        }
    }
    /**
     * Properties of an Encapsulated.
     * @deprecated Use csp_e2e_fs.Encapsulated.$Properties instead.
     */
    interface IEncapsulated extends csp_e2e_fs.Encapsulated.$Properties {
    }
    type EncapsulatedEncodable = types.WeakOpaque<IEncapsulated, {
        readonly EncapsulatedEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an Encapsulated. */
    class Encapsulated {
        /**
         * Constructs a new Encapsulated.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e_fs.Encapsulated.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Encapsulated dhType. */
        dhType: csp_e2e_fs.Encapsulated.DHType;
        /** Encapsulated counter. */
        counter: Long;
        /** Encapsulated offeredVersion. */
        offeredVersion: number;
        /** Encapsulated appliedVersion. */
        appliedVersion: number;
        /** Encapsulated groupIdentity. */
        groupIdentity?: (common.GroupIdentity | null);
        /** Encapsulated encryptedInner. */
        encryptedInner: Uint8Array;
        /**
         * Encodes the specified Encapsulated message. Does not implicitly {@link csp_e2e_fs.Encapsulated.verify|verify} messages.
         * @param message Encapsulated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e_fs.EncapsulatedEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an Encapsulated message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e_fs.Encapsulated & csp_e2e_fs.Encapsulated.$Shape} Encapsulated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e_fs.Encapsulated & csp_e2e_fs.Encapsulated.$Shape;
    }
    namespace Encapsulated {
        /** Properties of an Encapsulated. */
        interface $Properties {
            /** Encapsulated dhType */
            dhType?: (csp_e2e_fs.Encapsulated.DHType | null);
            /** Encapsulated counter */
            counter?: (Long | null);
            /** Encapsulated offeredVersion */
            offeredVersion?: (number | null);
            /** Encapsulated appliedVersion */
            appliedVersion?: (number | null);
            /** Encapsulated groupIdentity */
            groupIdentity?: (common.GroupIdentity | null);
            /** Encapsulated encryptedInner */
            encryptedInner?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an Encapsulated. */
        type $Shape = csp_e2e_fs.Encapsulated.$Properties;
        /** DHType enum. */
        enum DHType {
            /** TWODH value */
            TWODH = 0,
            /** FOURDH value */
            FOURDH = 1
        }
    }
}
/** Namespace csp_e2e. */
export namespace csp_e2e {
    /**
     * Properties of a MessageMetadata.
     * @deprecated Use csp_e2e.MessageMetadata.$Properties instead.
     */
    interface IMessageMetadata extends csp_e2e.MessageMetadata.$Properties {
    }
    type MessageMetadataEncodable = types.WeakOpaque<IMessageMetadata, {
        readonly MessageMetadataEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a MessageMetadata. */
    class MessageMetadata {
        /**
         * Constructs a new MessageMetadata.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e.MessageMetadata.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** MessageMetadata padding. */
        padding: Uint8Array;
        /** MessageMetadata messageId. */
        messageId: Long;
        /** MessageMetadata createdAt. */
        createdAt: Long;
        /** MessageMetadata nickname. */
        nickname?: (string | null);
        /**
         * Encodes the specified MessageMetadata message. Does not implicitly {@link csp_e2e.MessageMetadata.verify|verify} messages.
         * @param message MessageMetadata message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e.MessageMetadataEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a MessageMetadata message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e.MessageMetadata & csp_e2e.MessageMetadata.$Shape} MessageMetadata
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.MessageMetadata & csp_e2e.MessageMetadata.$Shape;
    }
    namespace MessageMetadata {
        /** Properties of a MessageMetadata. */
        interface $Properties {
            /** MessageMetadata padding */
            padding?: (Uint8Array | null);
            /** MessageMetadata messageId */
            messageId?: (Long | null);
            /** MessageMetadata createdAt */
            createdAt?: (Long | null);
            /** MessageMetadata nickname */
            nickname?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a MessageMetadata. */
        type $Shape = csp_e2e.MessageMetadata.$Properties;
    }
    /**
     * Properties of an EditMessage.
     * @deprecated Use csp_e2e.EditMessage.$Properties instead.
     */
    interface IEditMessage extends csp_e2e.EditMessage.$Properties {
    }
    type EditMessageEncodable = types.WeakOpaque<IEditMessage, {
        readonly EditMessageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an EditMessage. */
    class EditMessage {
        /**
         * Constructs a new EditMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e.EditMessage.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** EditMessage messageId. */
        messageId: Long;
        /** EditMessage text. */
        text: string;
        /**
         * Encodes the specified EditMessage message. Does not implicitly {@link csp_e2e.EditMessage.verify|verify} messages.
         * @param message EditMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e.EditMessageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an EditMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e.EditMessage & csp_e2e.EditMessage.$Shape} EditMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.EditMessage & csp_e2e.EditMessage.$Shape;
    }
    namespace EditMessage {
        /** Properties of an EditMessage. */
        interface $Properties {
            /** EditMessage messageId */
            messageId?: (Long | null);
            /** EditMessage text */
            text?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an EditMessage. */
        type $Shape = csp_e2e.EditMessage.$Properties;
    }
    /**
     * Properties of a DeleteMessage.
     * @deprecated Use csp_e2e.DeleteMessage.$Properties instead.
     */
    interface IDeleteMessage extends csp_e2e.DeleteMessage.$Properties {
    }
    type DeleteMessageEncodable = types.WeakOpaque<IDeleteMessage, {
        readonly DeleteMessageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DeleteMessage. */
    class DeleteMessage {
        /**
         * Constructs a new DeleteMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e.DeleteMessage.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DeleteMessage messageId. */
        messageId: Long;
        /**
         * Encodes the specified DeleteMessage message. Does not implicitly {@link csp_e2e.DeleteMessage.verify|verify} messages.
         * @param message DeleteMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e.DeleteMessageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DeleteMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e.DeleteMessage & csp_e2e.DeleteMessage.$Shape} DeleteMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.DeleteMessage & csp_e2e.DeleteMessage.$Shape;
    }
    namespace DeleteMessage {
        /** Properties of a DeleteMessage. */
        interface $Properties {
            /** DeleteMessage messageId */
            messageId?: (Long | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a DeleteMessage. */
        type $Shape = csp_e2e.DeleteMessage.$Properties;
    }
    /**
     * Properties of a GroupCallStart.
     * @deprecated Use csp_e2e.GroupCallStart.$Properties instead.
     */
    interface IGroupCallStart extends csp_e2e.GroupCallStart.$Properties {
    }
    type GroupCallStartEncodable = types.WeakOpaque<IGroupCallStart, {
        readonly GroupCallStartEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a GroupCallStart. */
    class GroupCallStart {
        /**
         * Constructs a new GroupCallStart.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e.GroupCallStart.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** GroupCallStart protocolVersion. */
        protocolVersion: number;
        /** GroupCallStart gck. */
        gck: Uint8Array;
        /** GroupCallStart sfuBaseUrl. */
        sfuBaseUrl: string;
        /**
         * Encodes the specified GroupCallStart message. Does not implicitly {@link csp_e2e.GroupCallStart.verify|verify} messages.
         * @param message GroupCallStart message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e.GroupCallStartEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a GroupCallStart message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e.GroupCallStart & csp_e2e.GroupCallStart.$Shape} GroupCallStart
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.GroupCallStart & csp_e2e.GroupCallStart.$Shape;
    }
    namespace GroupCallStart {
        /** Properties of a GroupCallStart. */
        interface $Properties {
            /** GroupCallStart protocolVersion */
            protocolVersion?: (number | null);
            /** GroupCallStart gck */
            gck?: (Uint8Array | null);
            /** GroupCallStart sfuBaseUrl */
            sfuBaseUrl?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a GroupCallStart. */
        type $Shape = csp_e2e.GroupCallStart.$Properties;
    }
    /**
     * Properties of a Reaction.
     * @deprecated Use csp_e2e.Reaction.$Properties instead.
     */
    interface IReaction extends csp_e2e.Reaction.$Properties {
    }
    type ReactionEncodable = types.WeakOpaque<IReaction, {
        readonly ReactionEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Reaction. */
    class Reaction {
        /**
         * Constructs a new Reaction.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e.Reaction.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Reaction messageId. */
        messageId: Long;
        /** Reaction apply. */
        apply?: (Uint8Array | null);
        /** Reaction withdraw. */
        withdraw?: (Uint8Array | null);
        /** Reaction action. */
        action?: ("apply" | "withdraw");
        /**
         * Encodes the specified Reaction message. Does not implicitly {@link csp_e2e.Reaction.verify|verify} messages.
         * @param message Reaction message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e.ReactionEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Reaction message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e.Reaction & csp_e2e.Reaction.$Shape} Reaction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.Reaction & csp_e2e.Reaction.$Shape;
    }
    namespace Reaction {
        /** Properties of a Reaction. */
        interface $Properties {
            /** Reaction messageId */
            messageId?: (Long | null);
            /** Reaction apply */
            apply?: (Uint8Array | null);
            /** Reaction withdraw */
            withdraw?: (Uint8Array | null);
            /** Reaction action */
            action?: ("apply" | "withdraw");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a Reaction. */
        type $Shape = {
            messageId?: Long | null;
            apply?: Uint8Array | null;
            withdraw?: Uint8Array | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            action?: undefined;
            apply?: null;
            withdraw?: null;
        } | {
            action?: "apply";
            apply: Uint8Array;
            withdraw?: null;
        } | {
            action?: "withdraw";
            apply?: null;
            withdraw: Uint8Array;
        }));
    }
    /**
     * Properties of a WorkSyncDelta.
     * @deprecated Use csp_e2e.WorkSyncDelta.$Properties instead.
     */
    interface IWorkSyncDelta extends csp_e2e.WorkSyncDelta.$Properties {
    }
    type WorkSyncDeltaEncodable = types.WeakOpaque<IWorkSyncDelta, {
        readonly WorkSyncDeltaEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a WorkSyncDelta. */
    class WorkSyncDelta {
        /**
         * Constructs a new WorkSyncDelta.
         * @param [properties] Properties to set
         */
        constructor(properties?: csp_e2e.WorkSyncDelta.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** WorkSyncDelta requireWorkSync. */
        requireWorkSync?: (common.Unit | null);
        /** WorkSyncDelta apply. */
        apply?: (csp_e2e.WorkSyncDelta.Apply | null);
        /** WorkSyncDelta action. */
        action?: ("requireWorkSync" | "apply");
        /**
         * Encodes the specified WorkSyncDelta message. Does not implicitly {@link csp_e2e.WorkSyncDelta.verify|verify} messages.
         * @param message WorkSyncDelta message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: csp_e2e.WorkSyncDeltaEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a WorkSyncDelta message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {csp_e2e.WorkSyncDelta & csp_e2e.WorkSyncDelta.$Shape} WorkSyncDelta
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.WorkSyncDelta & csp_e2e.WorkSyncDelta.$Shape;
    }
    namespace WorkSyncDelta {
        /** Properties of a WorkSyncDelta. */
        interface $Properties {
            /** WorkSyncDelta requireWorkSync */
            requireWorkSync?: (common.Unit | null);
            /** WorkSyncDelta apply */
            apply?: (csp_e2e.WorkSyncDelta.Apply | null);
            /** WorkSyncDelta action */
            action?: ("requireWorkSync" | "apply");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a WorkSyncDelta. */
        type $Shape = {
            requireWorkSync?: common.Unit.$Shape | null;
            apply?: csp_e2e.WorkSyncDelta.Apply.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            action?: undefined;
            requireWorkSync?: null;
            apply?: null;
        } | {
            action?: "requireWorkSync";
            requireWorkSync: common.Unit.$Shape;
            apply?: null;
        } | {
            action?: "apply";
            requireWorkSync?: null;
            apply: csp_e2e.WorkSyncDelta.Apply.$Shape;
        }));
        /**
         * Properties of a ContactSync.
         * @deprecated Use csp_e2e.WorkSyncDelta.ContactSync.$Properties instead.
         */
        interface IContactSync extends csp_e2e.WorkSyncDelta.ContactSync.$Properties {
        }
        type ContactSyncEncodable = types.WeakOpaque<IContactSync, {
            readonly ContactSyncEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a ContactSync. */
        class ContactSync {
            /**
             * Constructs a new ContactSync.
             * @param [properties] Properties to set
             */
            constructor(properties?: csp_e2e.WorkSyncDelta.ContactSync.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** ContactSync update. */
            update?: (csp_e2e.WorkSyncDelta.ContactSync.Update | null);
            /** ContactSync action. */
            action?: "update";
            /**
             * Encodes the specified ContactSync message. Does not implicitly {@link csp_e2e.WorkSyncDelta.ContactSync.verify|verify} messages.
             * @param message ContactSync message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: csp_e2e.WorkSyncDelta.ContactSyncEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a ContactSync message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {csp_e2e.WorkSyncDelta.ContactSync & csp_e2e.WorkSyncDelta.ContactSync.$Shape} ContactSync
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.WorkSyncDelta.ContactSync & csp_e2e.WorkSyncDelta.ContactSync.$Shape;
        }
        namespace ContactSync {
            /** Properties of a ContactSync. */
            interface $Properties {
                /** ContactSync update */
                update?: (csp_e2e.WorkSyncDelta.ContactSync.Update | null);
                /** ContactSync action */
                action?: "update";
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a ContactSync. */
            type $Shape = {
                update?: csp_e2e.WorkSyncDelta.ContactSync.Update.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                action?: undefined;
                update?: null;
            } | {
                action?: "update";
                update: csp_e2e.WorkSyncDelta.ContactSync.Update.$Shape;
            }));
            /**
             * Properties of an Update.
             * @deprecated Use csp_e2e.WorkSyncDelta.ContactSync.Update.$Properties instead.
             */
            interface IUpdate extends csp_e2e.WorkSyncDelta.ContactSync.Update.$Properties {
            }
            type UpdateEncodable = types.WeakOpaque<IUpdate, {
                readonly UpdateEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Update. */
            class Update {
                /**
                 * Constructs a new Update.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: csp_e2e.WorkSyncDelta.ContactSync.Update.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Update identity. */
                identity: string;
                /** Update availabilityStatus. */
                availabilityStatus?: (d2d_sync.WorkAvailabilityStatus | null);
                /**
                 * Encodes the specified Update message. Does not implicitly {@link csp_e2e.WorkSyncDelta.ContactSync.Update.verify|verify} messages.
                 * @param message Update message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: csp_e2e.WorkSyncDelta.ContactSync.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Update message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {csp_e2e.WorkSyncDelta.ContactSync.Update & csp_e2e.WorkSyncDelta.ContactSync.Update.$Shape} Update
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.WorkSyncDelta.ContactSync.Update & csp_e2e.WorkSyncDelta.ContactSync.Update.$Shape;
            }
            namespace Update {
                /** Properties of an Update. */
                interface $Properties {
                    /** Update identity */
                    identity?: (string | null);
                    /** Update availabilityStatus */
                    availabilityStatus?: (d2d_sync.WorkAvailabilityStatus | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Update. */
                type $Shape = csp_e2e.WorkSyncDelta.ContactSync.Update.$Properties;
            }
        }
        /**
         * Properties of a Delta.
         * @deprecated Use csp_e2e.WorkSyncDelta.Delta.$Properties instead.
         */
        interface IDelta extends csp_e2e.WorkSyncDelta.Delta.$Properties {
        }
        type DeltaEncodable = types.WeakOpaque<IDelta, {
            readonly DeltaEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Delta. */
        class Delta {
            /**
             * Constructs a new Delta.
             * @param [properties] Properties to set
             */
            constructor(properties?: csp_e2e.WorkSyncDelta.Delta.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Delta appliedAt. */
            appliedAt: Long;
            /** Delta contactSync. */
            contactSync?: (csp_e2e.WorkSyncDelta.ContactSync | null);
            /** Delta action. */
            action?: "contactSync";
            /**
             * Encodes the specified Delta message. Does not implicitly {@link csp_e2e.WorkSyncDelta.Delta.verify|verify} messages.
             * @param message Delta message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: csp_e2e.WorkSyncDelta.DeltaEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Delta message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {csp_e2e.WorkSyncDelta.Delta & csp_e2e.WorkSyncDelta.Delta.$Shape} Delta
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.WorkSyncDelta.Delta & csp_e2e.WorkSyncDelta.Delta.$Shape;
        }
        namespace Delta {
            /** Properties of a Delta. */
            interface $Properties {
                /** Delta appliedAt */
                appliedAt?: (Long | null);
                /** Delta contactSync */
                contactSync?: (csp_e2e.WorkSyncDelta.ContactSync | null);
                /** Delta action */
                action?: "contactSync";
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a Delta. */
            type $Shape = {
                appliedAt?: Long | null;
                contactSync?: csp_e2e.WorkSyncDelta.ContactSync.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                action?: undefined;
                contactSync?: null;
            } | {
                action?: "contactSync";
                contactSync: csp_e2e.WorkSyncDelta.ContactSync.$Shape;
            }));
        }
        /**
         * Properties of an Apply.
         * @deprecated Use csp_e2e.WorkSyncDelta.Apply.$Properties instead.
         */
        interface IApply extends csp_e2e.WorkSyncDelta.Apply.$Properties {
        }
        type ApplyEncodable = types.WeakOpaque<IApply, {
            readonly ApplyEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Apply. */
        class Apply {
            /**
             * Constructs a new Apply.
             * @param [properties] Properties to set
             */
            constructor(properties?: csp_e2e.WorkSyncDelta.Apply.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Apply deltas. */
            deltas: readonly csp_e2e.WorkSyncDelta.Delta[];
            /**
             * Encodes the specified Apply message. Does not implicitly {@link csp_e2e.WorkSyncDelta.Apply.verify|verify} messages.
             * @param message Apply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: csp_e2e.WorkSyncDelta.ApplyEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Apply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {csp_e2e.WorkSyncDelta.Apply & csp_e2e.WorkSyncDelta.Apply.$Shape} Apply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): csp_e2e.WorkSyncDelta.Apply & csp_e2e.WorkSyncDelta.Apply.$Shape;
        }
        namespace Apply {
            /** Properties of an Apply. */
            interface $Properties {
                /** Apply deltas */
                deltas?: (readonly csp_e2e.WorkSyncDelta.Delta[] | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an Apply. */
            type $Shape = {
                deltas?: readonly csp_e2e.WorkSyncDelta.Delta.$Shape[] | null;
                $unknowns?: readonly Uint8Array[];
            };
        }
    }
}
/** Namespace d2d_sync. */
export namespace d2d_sync {
    /** ReadReceiptPolicy enum. */
    enum ReadReceiptPolicy {
        /** SEND_READ_RECEIPT value */
        SEND_READ_RECEIPT = 0,
        /** DONT_SEND_READ_RECEIPT value */
        DONT_SEND_READ_RECEIPT = 1
    }
    /** TypingIndicatorPolicy enum. */
    enum TypingIndicatorPolicy {
        /** SEND_TYPING_INDICATOR value */
        SEND_TYPING_INDICATOR = 0,
        /** DONT_SEND_TYPING_INDICATOR value */
        DONT_SEND_TYPING_INDICATOR = 1
    }
    /** WorkAvailabilityStatusCategory enum. */
    enum WorkAvailabilityStatusCategory {
        /** NONE value */
        NONE = 0,
        /** UNAVAILABLE value */
        UNAVAILABLE = 1,
        /** BUSY value */
        BUSY = 2
    }
    /**
     * Properties of a WorkAvailabilityStatus.
     * @deprecated Use d2d_sync.WorkAvailabilityStatus.$Properties instead.
     */
    interface IWorkAvailabilityStatus extends d2d_sync.WorkAvailabilityStatus.$Properties {
    }
    type WorkAvailabilityStatusEncodable = types.WeakOpaque<IWorkAvailabilityStatus, {
        readonly WorkAvailabilityStatusEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a WorkAvailabilityStatus. */
    class WorkAvailabilityStatus {
        /**
         * Constructs a new WorkAvailabilityStatus.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_sync.WorkAvailabilityStatus.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** WorkAvailabilityStatus category. */
        category: d2d_sync.WorkAvailabilityStatusCategory;
        /** WorkAvailabilityStatus description. */
        description: string;
        /**
         * Encodes the specified WorkAvailabilityStatus message. Does not implicitly {@link d2d_sync.WorkAvailabilityStatus.verify|verify} messages.
         * @param message WorkAvailabilityStatus message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_sync.WorkAvailabilityStatusEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a WorkAvailabilityStatus message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_sync.WorkAvailabilityStatus & d2d_sync.WorkAvailabilityStatus.$Shape} WorkAvailabilityStatus
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.WorkAvailabilityStatus & d2d_sync.WorkAvailabilityStatus.$Shape;
    }
    namespace WorkAvailabilityStatus {
        /** Properties of a WorkAvailabilityStatus. */
        interface $Properties {
            /** WorkAvailabilityStatus category */
            category?: (d2d_sync.WorkAvailabilityStatusCategory | null);
            /** WorkAvailabilityStatus description */
            description?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a WorkAvailabilityStatus. */
        type $Shape = d2d_sync.WorkAvailabilityStatus.$Properties;
    }
    /** ConversationVisibility enum. */
    enum ConversationVisibility {
        /** NORMAL value */
        NORMAL = 0,
        /** PINNED value */
        PINNED = 2,
        /** ARCHIVED value */
        ARCHIVED = 1
    }
    /** ConversationCategory enum. */
    enum ConversationCategory {
        /** DEFAULT value */
        DEFAULT = 0,
        /** PROTECTED value */
        PROTECTED = 1
    }
    /**
     * Properties of a MdmParameters.
     * @deprecated Use d2d_sync.MdmParameters.$Properties instead.
     */
    interface IMdmParameters extends d2d_sync.MdmParameters.$Properties {
    }
    type MdmParametersEncodable = types.WeakOpaque<IMdmParameters, {
        readonly MdmParametersEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a MdmParameters. */
    class MdmParameters {
        /**
         * Constructs a new MdmParameters.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_sync.MdmParameters.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** MdmParameters externalParameters. */
        externalParameters: {
            [k: string]: d2d_sync.MdmParameters.Parameter;
        };
        /** MdmParameters threemaParameters. */
        threemaParameters: {
            [k: string]: d2d_sync.MdmParameters.Parameter;
        };
        /** MdmParameters parameterPrecedence. */
        parameterPrecedence: d2d_sync.MdmParameters.ParameterPrecedence;
        /**
         * Encodes the specified MdmParameters message. Does not implicitly {@link d2d_sync.MdmParameters.verify|verify} messages.
         * @param message MdmParameters message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_sync.MdmParametersEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a MdmParameters message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_sync.MdmParameters & d2d_sync.MdmParameters.$Shape} MdmParameters
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.MdmParameters & d2d_sync.MdmParameters.$Shape;
    }
    namespace MdmParameters {
        /** Properties of a MdmParameters. */
        interface $Properties {
            /** MdmParameters externalParameters */
            externalParameters?: ({
                [k: string]: d2d_sync.MdmParameters.Parameter;
            } | null);
            /** MdmParameters threemaParameters */
            threemaParameters?: ({
                [k: string]: d2d_sync.MdmParameters.Parameter;
            } | null);
            /** MdmParameters parameterPrecedence */
            parameterPrecedence?: (d2d_sync.MdmParameters.ParameterPrecedence | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a MdmParameters. */
        type $Shape = {
            externalParameters?: {
                [k: string]: d2d_sync.MdmParameters.Parameter.$Shape;
            } | null;
            threemaParameters?: {
                [k: string]: d2d_sync.MdmParameters.Parameter.$Shape;
            } | null;
            parameterPrecedence?: d2d_sync.MdmParameters.ParameterPrecedence | null;
            $unknowns?: readonly Uint8Array[];
        };
        /**
         * Properties of a Parameter.
         * @deprecated Use d2d_sync.MdmParameters.Parameter.$Properties instead.
         */
        interface IParameter extends d2d_sync.MdmParameters.Parameter.$Properties {
        }
        type ParameterEncodable = types.WeakOpaque<IParameter, {
            readonly ParameterEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Parameter. */
        class Parameter {
            /**
             * Constructs a new Parameter.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.MdmParameters.Parameter.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Parameter stringValue. */
            stringValue?: (string | null);
            /** Parameter integerValue. */
            integerValue?: (Long | null);
            /** Parameter booleanValue. */
            booleanValue?: (boolean | null);
            /** Parameter value. */
            value?: ("stringValue" | "integerValue" | "booleanValue");
            /**
             * Encodes the specified Parameter message. Does not implicitly {@link d2d_sync.MdmParameters.Parameter.verify|verify} messages.
             * @param message Parameter message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.MdmParameters.ParameterEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Parameter message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.MdmParameters.Parameter & d2d_sync.MdmParameters.Parameter.$Shape} Parameter
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.MdmParameters.Parameter & d2d_sync.MdmParameters.Parameter.$Shape;
        }
        namespace Parameter {
            /** Properties of a Parameter. */
            interface $Properties {
                /** Parameter stringValue */
                stringValue?: (string | null);
                /** Parameter integerValue */
                integerValue?: (Long | null);
                /** Parameter booleanValue */
                booleanValue?: (boolean | null);
                /** Parameter value */
                value?: ("stringValue" | "integerValue" | "booleanValue");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a Parameter. */
            type $Shape = {
                stringValue?: string | null;
                integerValue?: Long | null;
                booleanValue?: boolean | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                value?: undefined;
                stringValue?: null;
                integerValue?: null;
                booleanValue?: null;
            } | {
                value?: "stringValue";
                stringValue: string;
                integerValue?: null;
                booleanValue?: null;
            } | {
                value?: "integerValue";
                stringValue?: null;
                integerValue: Long;
                booleanValue?: null;
            } | {
                value?: "booleanValue";
                stringValue?: null;
                integerValue?: null;
                booleanValue: boolean;
            }));
        }
        /** ParameterPrecedence enum. */
        enum ParameterPrecedence {
            /** THREEMA value */
            THREEMA = 0,
            /** EXTERNAL value */
            EXTERNAL = 1
        }
    }
    /**
     * Properties of a ThreemaWorkCredentials.
     * @deprecated Use d2d_sync.ThreemaWorkCredentials.$Properties instead.
     */
    interface IThreemaWorkCredentials extends d2d_sync.ThreemaWorkCredentials.$Properties {
    }
    type ThreemaWorkCredentialsEncodable = types.WeakOpaque<IThreemaWorkCredentials, {
        readonly ThreemaWorkCredentialsEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ThreemaWorkCredentials. */
    class ThreemaWorkCredentials {
        /**
         * Constructs a new ThreemaWorkCredentials.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_sync.ThreemaWorkCredentials.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** ThreemaWorkCredentials username. */
        username: string;
        /** ThreemaWorkCredentials password. */
        password: string;
        /**
         * Encodes the specified ThreemaWorkCredentials message. Does not implicitly {@link d2d_sync.ThreemaWorkCredentials.verify|verify} messages.
         * @param message ThreemaWorkCredentials message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_sync.ThreemaWorkCredentialsEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ThreemaWorkCredentials message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_sync.ThreemaWorkCredentials & d2d_sync.ThreemaWorkCredentials.$Shape} ThreemaWorkCredentials
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.ThreemaWorkCredentials & d2d_sync.ThreemaWorkCredentials.$Shape;
    }
    namespace ThreemaWorkCredentials {
        /** Properties of a ThreemaWorkCredentials. */
        interface $Properties {
            /** ThreemaWorkCredentials username */
            username?: (string | null);
            /** ThreemaWorkCredentials password */
            password?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ThreemaWorkCredentials. */
        type $Shape = d2d_sync.ThreemaWorkCredentials.$Properties;
    }
    /**
     * Properties of a UserProfile.
     * @deprecated Use d2d_sync.UserProfile.$Properties instead.
     */
    interface IUserProfile extends d2d_sync.UserProfile.$Properties {
    }
    type UserProfileEncodable = types.WeakOpaque<IUserProfile, {
        readonly UserProfileEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a UserProfile. */
    class UserProfile {
        /**
         * Constructs a new UserProfile.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_sync.UserProfile.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** UserProfile nickname. */
        nickname?: (string | null);
        /** UserProfile profilePicture. */
        profilePicture?: (common.DeltaImage | null);
        /** UserProfile profilePictureShareWith. */
        profilePictureShareWith?: (d2d_sync.UserProfile.ProfilePictureShareWith | null);
        /** UserProfile identityLinks. */
        identityLinks?: (d2d_sync.UserProfile.IdentityLinks | null);
        /** UserProfile workAvailabilityStatus. */
        workAvailabilityStatus?: (d2d_sync.WorkAvailabilityStatus | null);
        /**
         * Encodes the specified UserProfile message. Does not implicitly {@link d2d_sync.UserProfile.verify|verify} messages.
         * @param message UserProfile message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_sync.UserProfileEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a UserProfile message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_sync.UserProfile & d2d_sync.UserProfile.$Shape} UserProfile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.UserProfile & d2d_sync.UserProfile.$Shape;
    }
    namespace UserProfile {
        /** Properties of a UserProfile. */
        interface $Properties {
            /** UserProfile nickname */
            nickname?: (string | null);
            /** UserProfile profilePicture */
            profilePicture?: (common.DeltaImage | null);
            /** UserProfile profilePictureShareWith */
            profilePictureShareWith?: (d2d_sync.UserProfile.ProfilePictureShareWith | null);
            /** UserProfile identityLinks */
            identityLinks?: (d2d_sync.UserProfile.IdentityLinks | null);
            /** UserProfile workAvailabilityStatus */
            workAvailabilityStatus?: (d2d_sync.WorkAvailabilityStatus | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a UserProfile. */
        type $Shape = {
            nickname?: string | null;
            profilePicture?: common.DeltaImage.$Shape | null;
            profilePictureShareWith?: d2d_sync.UserProfile.ProfilePictureShareWith.$Shape | null;
            identityLinks?: d2d_sync.UserProfile.IdentityLinks.$Shape | null;
            workAvailabilityStatus?: d2d_sync.WorkAvailabilityStatus.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        };
        /**
         * Properties of a ProfilePictureShareWith.
         * @deprecated Use d2d_sync.UserProfile.ProfilePictureShareWith.$Properties instead.
         */
        interface IProfilePictureShareWith extends d2d_sync.UserProfile.ProfilePictureShareWith.$Properties {
        }
        type ProfilePictureShareWithEncodable = types.WeakOpaque<IProfilePictureShareWith, {
            readonly ProfilePictureShareWithEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a ProfilePictureShareWith. */
        class ProfilePictureShareWith {
            /**
             * Constructs a new ProfilePictureShareWith.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.UserProfile.ProfilePictureShareWith.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** ProfilePictureShareWith nobody. */
            nobody?: (common.Unit | null);
            /** ProfilePictureShareWith everyone. */
            everyone?: (common.Unit | null);
            /** ProfilePictureShareWith allowList. */
            allowList?: (common.Identities | null);
            /** ProfilePictureShareWith policy. */
            policy?: ("nobody" | "everyone" | "allowList");
            /**
             * Encodes the specified ProfilePictureShareWith message. Does not implicitly {@link d2d_sync.UserProfile.ProfilePictureShareWith.verify|verify} messages.
             * @param message ProfilePictureShareWith message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.UserProfile.ProfilePictureShareWithEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a ProfilePictureShareWith message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.UserProfile.ProfilePictureShareWith & d2d_sync.UserProfile.ProfilePictureShareWith.$Shape} ProfilePictureShareWith
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.UserProfile.ProfilePictureShareWith & d2d_sync.UserProfile.ProfilePictureShareWith.$Shape;
        }
        namespace ProfilePictureShareWith {
            /** Properties of a ProfilePictureShareWith. */
            interface $Properties {
                /** ProfilePictureShareWith nobody */
                nobody?: (common.Unit | null);
                /** ProfilePictureShareWith everyone */
                everyone?: (common.Unit | null);
                /** ProfilePictureShareWith allowList */
                allowList?: (common.Identities | null);
                /** ProfilePictureShareWith policy */
                policy?: ("nobody" | "everyone" | "allowList");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a ProfilePictureShareWith. */
            type $Shape = {
                nobody?: common.Unit.$Shape | null;
                everyone?: common.Unit.$Shape | null;
                allowList?: common.Identities.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                policy?: undefined;
                nobody?: null;
                everyone?: null;
                allowList?: null;
            } | {
                policy?: "nobody";
                nobody: common.Unit.$Shape;
                everyone?: null;
                allowList?: null;
            } | {
                policy?: "everyone";
                nobody?: null;
                everyone: common.Unit.$Shape;
                allowList?: null;
            } | {
                policy?: "allowList";
                nobody?: null;
                everyone?: null;
                allowList: common.Identities.$Shape;
            }));
        }
        /**
         * Properties of an IdentityLinks.
         * @deprecated Use d2d_sync.UserProfile.IdentityLinks.$Properties instead.
         */
        interface IIdentityLinks extends d2d_sync.UserProfile.IdentityLinks.$Properties {
        }
        type IdentityLinksEncodable = types.WeakOpaque<IIdentityLinks, {
            readonly IdentityLinksEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an IdentityLinks. */
        class IdentityLinks {
            /**
             * Constructs a new IdentityLinks.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.UserProfile.IdentityLinks.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** IdentityLinks links. */
            links: readonly d2d_sync.UserProfile.IdentityLinks.IdentityLink[];
            /**
             * Encodes the specified IdentityLinks message. Does not implicitly {@link d2d_sync.UserProfile.IdentityLinks.verify|verify} messages.
             * @param message IdentityLinks message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.UserProfile.IdentityLinksEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an IdentityLinks message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.UserProfile.IdentityLinks & d2d_sync.UserProfile.IdentityLinks.$Shape} IdentityLinks
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.UserProfile.IdentityLinks & d2d_sync.UserProfile.IdentityLinks.$Shape;
        }
        namespace IdentityLinks {
            /** Properties of an IdentityLinks. */
            interface $Properties {
                /** IdentityLinks links */
                links?: (readonly d2d_sync.UserProfile.IdentityLinks.IdentityLink[] | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an IdentityLinks. */
            type $Shape = {
                links?: readonly d2d_sync.UserProfile.IdentityLinks.IdentityLink.$Shape[] | null;
                $unknowns?: readonly Uint8Array[];
            };
            /**
             * Properties of an IdentityLink.
             * @deprecated Use d2d_sync.UserProfile.IdentityLinks.IdentityLink.$Properties instead.
             */
            interface IIdentityLink extends d2d_sync.UserProfile.IdentityLinks.IdentityLink.$Properties {
            }
            type IdentityLinkEncodable = types.WeakOpaque<IIdentityLink, {
                readonly IdentityLinkEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an IdentityLink. */
            class IdentityLink {
                /**
                 * Constructs a new IdentityLink.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: d2d_sync.UserProfile.IdentityLinks.IdentityLink.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** IdentityLink phoneNumber. */
                phoneNumber?: (string | null);
                /** IdentityLink email. */
                email?: (string | null);
                /** IdentityLink description. */
                description: string;
                /** IdentityLink type. */
                type?: ("phoneNumber" | "email");
                /**
                 * Encodes the specified IdentityLink message. Does not implicitly {@link d2d_sync.UserProfile.IdentityLinks.IdentityLink.verify|verify} messages.
                 * @param message IdentityLink message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: d2d_sync.UserProfile.IdentityLinks.IdentityLinkEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an IdentityLink message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {d2d_sync.UserProfile.IdentityLinks.IdentityLink & d2d_sync.UserProfile.IdentityLinks.IdentityLink.$Shape} IdentityLink
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.UserProfile.IdentityLinks.IdentityLink & d2d_sync.UserProfile.IdentityLinks.IdentityLink.$Shape;
            }
            namespace IdentityLink {
                /** Properties of an IdentityLink. */
                interface $Properties {
                    /** IdentityLink phoneNumber */
                    phoneNumber?: (string | null);
                    /** IdentityLink email */
                    email?: (string | null);
                    /** IdentityLink description */
                    description?: (string | null);
                    /** IdentityLink type */
                    type?: ("phoneNumber" | "email");
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Narrowed shape of an IdentityLink. */
                type $Shape = {
                    phoneNumber?: string | null;
                    email?: string | null;
                    description?: string | null;
                    $unknowns?: readonly Uint8Array[];
                } & (({
                    type?: undefined;
                    phoneNumber?: null;
                    email?: null;
                } | {
                    type?: "phoneNumber";
                    phoneNumber: string;
                    email?: null;
                } | {
                    type?: "email";
                    phoneNumber?: null;
                    email: string;
                }));
            }
        }
    }
    /**
     * Properties of a Contact.
     * @deprecated Use d2d_sync.Contact.$Properties instead.
     */
    interface IContact extends d2d_sync.Contact.$Properties {
    }
    type ContactEncodable = types.WeakOpaque<IContact, {
        readonly ContactEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Contact. */
    class Contact {
        /**
         * Constructs a new Contact.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_sync.Contact.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Contact identity. */
        identity: string;
        /** Contact publicKey. */
        publicKey?: (Uint8Array | null);
        /** Contact createdAt. */
        createdAt?: (Long | null);
        /** Contact firstName. */
        firstName?: (string | null);
        /** Contact lastName. */
        lastName?: (string | null);
        /** Contact nickname. */
        nickname?: (string | null);
        /** Contact verificationLevel. */
        verificationLevel?: (d2d_sync.Contact.VerificationLevel | null);
        /** Contact workVerificationLevel. */
        workVerificationLevel?: (d2d_sync.Contact.WorkVerificationLevel | null);
        /** Contact identityType. */
        identityType?: (d2d_sync.Contact.IdentityType | null);
        /** Contact acquaintanceLevel. */
        acquaintanceLevel?: (d2d_sync.Contact.AcquaintanceLevel | null);
        /** Contact activityState. */
        activityState?: (d2d_sync.Contact.ActivityState | null);
        /** Contact featureMask. */
        featureMask?: (Long | null);
        /** Contact syncState. */
        syncState?: (d2d_sync.Contact.SyncState | null);
        /** Contact contactDefinedProfilePicture. */
        contactDefinedProfilePicture?: (common.DeltaImage | null);
        /** Contact userDefinedProfilePicture. */
        userDefinedProfilePicture?: (common.DeltaImage | null);
        /** Contact workLastFullSyncAt. */
        workLastFullSyncAt?: (Long | null);
        /** Contact workAvailabilityStatus. */
        workAvailabilityStatus?: (d2d_sync.WorkAvailabilityStatus | null);
        /** Contact readReceiptPolicyOverride. */
        readReceiptPolicyOverride?: (d2d_sync.Contact.ReadReceiptPolicyOverride | null);
        /** Contact typingIndicatorPolicyOverride. */
        typingIndicatorPolicyOverride?: (d2d_sync.Contact.TypingIndicatorPolicyOverride | null);
        /** Contact notificationTriggerPolicyOverride. */
        notificationTriggerPolicyOverride?: (d2d_sync.Contact.NotificationTriggerPolicyOverride | null);
        /** Contact deprecatedNotificationSoundPolicyOverride. */
        deprecatedNotificationSoundPolicyOverride?: (d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride | null);
        /** Contact conversationCategory. */
        conversationCategory?: (d2d_sync.ConversationCategory | null);
        /** Contact conversationVisibility. */
        conversationVisibility?: (d2d_sync.ConversationVisibility | null);
        /**
         * Encodes the specified Contact message. Does not implicitly {@link d2d_sync.Contact.verify|verify} messages.
         * @param message Contact message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_sync.ContactEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Contact message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_sync.Contact & d2d_sync.Contact.$Shape} Contact
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Contact & d2d_sync.Contact.$Shape;
    }
    namespace Contact {
        /** Properties of a Contact. */
        interface $Properties {
            /** Contact identity */
            identity?: (string | null);
            /** Contact publicKey */
            publicKey?: (Uint8Array | null);
            /** Contact createdAt */
            createdAt?: (Long | null);
            /** Contact firstName */
            firstName?: (string | null);
            /** Contact lastName */
            lastName?: (string | null);
            /** Contact nickname */
            nickname?: (string | null);
            /** Contact verificationLevel */
            verificationLevel?: (d2d_sync.Contact.VerificationLevel | null);
            /** Contact workVerificationLevel */
            workVerificationLevel?: (d2d_sync.Contact.WorkVerificationLevel | null);
            /** Contact identityType */
            identityType?: (d2d_sync.Contact.IdentityType | null);
            /** Contact acquaintanceLevel */
            acquaintanceLevel?: (d2d_sync.Contact.AcquaintanceLevel | null);
            /** Contact activityState */
            activityState?: (d2d_sync.Contact.ActivityState | null);
            /** Contact featureMask */
            featureMask?: (Long | null);
            /** Contact syncState */
            syncState?: (d2d_sync.Contact.SyncState | null);
            /** Contact contactDefinedProfilePicture */
            contactDefinedProfilePicture?: (common.DeltaImage | null);
            /** Contact userDefinedProfilePicture */
            userDefinedProfilePicture?: (common.DeltaImage | null);
            /** Contact workLastFullSyncAt */
            workLastFullSyncAt?: (Long | null);
            /** Contact workAvailabilityStatus */
            workAvailabilityStatus?: (d2d_sync.WorkAvailabilityStatus | null);
            /** Contact readReceiptPolicyOverride */
            readReceiptPolicyOverride?: (d2d_sync.Contact.ReadReceiptPolicyOverride | null);
            /** Contact typingIndicatorPolicyOverride */
            typingIndicatorPolicyOverride?: (d2d_sync.Contact.TypingIndicatorPolicyOverride | null);
            /** Contact notificationTriggerPolicyOverride */
            notificationTriggerPolicyOverride?: (d2d_sync.Contact.NotificationTriggerPolicyOverride | null);
            /** Contact deprecatedNotificationSoundPolicyOverride */
            deprecatedNotificationSoundPolicyOverride?: (d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride | null);
            /** Contact conversationCategory */
            conversationCategory?: (d2d_sync.ConversationCategory | null);
            /** Contact conversationVisibility */
            conversationVisibility?: (d2d_sync.ConversationVisibility | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Contact. */
        type $Shape = {
            identity?: string | null;
            publicKey?: Uint8Array | null;
            createdAt?: Long | null;
            firstName?: string | null;
            lastName?: string | null;
            nickname?: string | null;
            verificationLevel?: d2d_sync.Contact.VerificationLevel | null;
            workVerificationLevel?: d2d_sync.Contact.WorkVerificationLevel | null;
            identityType?: d2d_sync.Contact.IdentityType | null;
            acquaintanceLevel?: d2d_sync.Contact.AcquaintanceLevel | null;
            activityState?: d2d_sync.Contact.ActivityState | null;
            featureMask?: Long | null;
            syncState?: d2d_sync.Contact.SyncState | null;
            contactDefinedProfilePicture?: common.DeltaImage.$Shape | null;
            userDefinedProfilePicture?: common.DeltaImage.$Shape | null;
            workLastFullSyncAt?: Long | null;
            workAvailabilityStatus?: d2d_sync.WorkAvailabilityStatus.$Shape | null;
            readReceiptPolicyOverride?: d2d_sync.Contact.ReadReceiptPolicyOverride.$Shape | null;
            typingIndicatorPolicyOverride?: d2d_sync.Contact.TypingIndicatorPolicyOverride.$Shape | null;
            notificationTriggerPolicyOverride?: d2d_sync.Contact.NotificationTriggerPolicyOverride.$Shape | null;
            deprecatedNotificationSoundPolicyOverride?: d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride.$Shape | null;
            conversationCategory?: d2d_sync.ConversationCategory | null;
            conversationVisibility?: d2d_sync.ConversationVisibility | null;
            $unknowns?: readonly Uint8Array[];
        };
        /** VerificationLevel enum. */
        enum VerificationLevel {
            /** UNVERIFIED value */
            UNVERIFIED = 0,
            /** SERVER_VERIFIED value */
            SERVER_VERIFIED = 1,
            /** FULLY_VERIFIED value */
            FULLY_VERIFIED = 2
        }
        /** WorkVerificationLevel enum. */
        enum WorkVerificationLevel {
            /** NONE value */
            NONE = 0,
            /** WORK_SUBSCRIPTION_VERIFIED value */
            WORK_SUBSCRIPTION_VERIFIED = 1
        }
        /** IdentityType enum. */
        enum IdentityType {
            /** REGULAR value */
            REGULAR = 0,
            /** WORK value */
            WORK = 1
        }
        /** AcquaintanceLevel enum. */
        enum AcquaintanceLevel {
            /** DIRECT value */
            DIRECT = 0,
            /** GROUP_OR_DELETED value */
            GROUP_OR_DELETED = 1
        }
        /** ActivityState enum. */
        enum ActivityState {
            /** ACTIVE value */
            ACTIVE = 0,
            /** INACTIVE value */
            INACTIVE = 1,
            /** INVALID value */
            INVALID = 2
        }
        /** SyncState enum. */
        enum SyncState {
            /** INITIAL value */
            INITIAL = 0,
            /** IMPORTED value */
            IMPORTED = 1,
            /** CUSTOM value */
            CUSTOM = 2
        }
        /**
         * Properties of a ReadReceiptPolicyOverride.
         * @deprecated Use d2d_sync.Contact.ReadReceiptPolicyOverride.$Properties instead.
         */
        interface IReadReceiptPolicyOverride extends d2d_sync.Contact.ReadReceiptPolicyOverride.$Properties {
        }
        type ReadReceiptPolicyOverrideEncodable = types.WeakOpaque<IReadReceiptPolicyOverride, {
            readonly ReadReceiptPolicyOverrideEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a ReadReceiptPolicyOverride. */
        class ReadReceiptPolicyOverride {
            /**
             * Constructs a new ReadReceiptPolicyOverride.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.Contact.ReadReceiptPolicyOverride.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** ReadReceiptPolicyOverride default. */
            default?: (common.Unit | null);
            /** ReadReceiptPolicyOverride policy. */
            policy?: (d2d_sync.ReadReceiptPolicy | null);
            /** ReadReceiptPolicyOverride override. */
            override?: ("default" | "policy");
            /**
             * Encodes the specified ReadReceiptPolicyOverride message. Does not implicitly {@link d2d_sync.Contact.ReadReceiptPolicyOverride.verify|verify} messages.
             * @param message ReadReceiptPolicyOverride message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.Contact.ReadReceiptPolicyOverrideEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a ReadReceiptPolicyOverride message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.Contact.ReadReceiptPolicyOverride & d2d_sync.Contact.ReadReceiptPolicyOverride.$Shape} ReadReceiptPolicyOverride
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Contact.ReadReceiptPolicyOverride & d2d_sync.Contact.ReadReceiptPolicyOverride.$Shape;
        }
        namespace ReadReceiptPolicyOverride {
            /** Properties of a ReadReceiptPolicyOverride. */
            interface $Properties {
                /** ReadReceiptPolicyOverride default */
                "default"?: (common.Unit | null);
                /** ReadReceiptPolicyOverride policy */
                policy?: (d2d_sync.ReadReceiptPolicy | null);
                /** ReadReceiptPolicyOverride override */
                override?: ("default" | "policy");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a ReadReceiptPolicyOverride. */
            type $Shape = {
                "default"?: common.Unit.$Shape | null;
                policy?: d2d_sync.ReadReceiptPolicy | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                override?: undefined;
                "default"?: null;
                policy?: null;
            } | {
                override?: "default";
                "default": common.Unit.$Shape;
                policy?: null;
            } | {
                override?: "policy";
                "default"?: null;
                policy: d2d_sync.ReadReceiptPolicy;
            }));
        }
        /**
         * Properties of a TypingIndicatorPolicyOverride.
         * @deprecated Use d2d_sync.Contact.TypingIndicatorPolicyOverride.$Properties instead.
         */
        interface ITypingIndicatorPolicyOverride extends d2d_sync.Contact.TypingIndicatorPolicyOverride.$Properties {
        }
        type TypingIndicatorPolicyOverrideEncodable = types.WeakOpaque<ITypingIndicatorPolicyOverride, {
            readonly TypingIndicatorPolicyOverrideEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a TypingIndicatorPolicyOverride. */
        class TypingIndicatorPolicyOverride {
            /**
             * Constructs a new TypingIndicatorPolicyOverride.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.Contact.TypingIndicatorPolicyOverride.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** TypingIndicatorPolicyOverride default. */
            default?: (common.Unit | null);
            /** TypingIndicatorPolicyOverride policy. */
            policy?: (d2d_sync.TypingIndicatorPolicy | null);
            /** TypingIndicatorPolicyOverride override. */
            override?: ("default" | "policy");
            /**
             * Encodes the specified TypingIndicatorPolicyOverride message. Does not implicitly {@link d2d_sync.Contact.TypingIndicatorPolicyOverride.verify|verify} messages.
             * @param message TypingIndicatorPolicyOverride message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.Contact.TypingIndicatorPolicyOverrideEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a TypingIndicatorPolicyOverride message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.Contact.TypingIndicatorPolicyOverride & d2d_sync.Contact.TypingIndicatorPolicyOverride.$Shape} TypingIndicatorPolicyOverride
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Contact.TypingIndicatorPolicyOverride & d2d_sync.Contact.TypingIndicatorPolicyOverride.$Shape;
        }
        namespace TypingIndicatorPolicyOverride {
            /** Properties of a TypingIndicatorPolicyOverride. */
            interface $Properties {
                /** TypingIndicatorPolicyOverride default */
                "default"?: (common.Unit | null);
                /** TypingIndicatorPolicyOverride policy */
                policy?: (d2d_sync.TypingIndicatorPolicy | null);
                /** TypingIndicatorPolicyOverride override */
                override?: ("default" | "policy");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a TypingIndicatorPolicyOverride. */
            type $Shape = {
                "default"?: common.Unit.$Shape | null;
                policy?: d2d_sync.TypingIndicatorPolicy | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                override?: undefined;
                "default"?: null;
                policy?: null;
            } | {
                override?: "default";
                "default": common.Unit.$Shape;
                policy?: null;
            } | {
                override?: "policy";
                "default"?: null;
                policy: d2d_sync.TypingIndicatorPolicy;
            }));
        }
        /**
         * Properties of a NotificationTriggerPolicyOverride.
         * @deprecated Use d2d_sync.Contact.NotificationTriggerPolicyOverride.$Properties instead.
         */
        interface INotificationTriggerPolicyOverride extends d2d_sync.Contact.NotificationTriggerPolicyOverride.$Properties {
        }
        type NotificationTriggerPolicyOverrideEncodable = types.WeakOpaque<INotificationTriggerPolicyOverride, {
            readonly NotificationTriggerPolicyOverrideEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a NotificationTriggerPolicyOverride. */
        class NotificationTriggerPolicyOverride {
            /**
             * Constructs a new NotificationTriggerPolicyOverride.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.Contact.NotificationTriggerPolicyOverride.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** NotificationTriggerPolicyOverride default. */
            default?: (common.Unit | null);
            /** NotificationTriggerPolicyOverride policy. */
            policy?: (d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy | null);
            /** NotificationTriggerPolicyOverride override. */
            override?: ("default" | "policy");
            /**
             * Encodes the specified NotificationTriggerPolicyOverride message. Does not implicitly {@link d2d_sync.Contact.NotificationTriggerPolicyOverride.verify|verify} messages.
             * @param message NotificationTriggerPolicyOverride message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.Contact.NotificationTriggerPolicyOverrideEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a NotificationTriggerPolicyOverride message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.Contact.NotificationTriggerPolicyOverride & d2d_sync.Contact.NotificationTriggerPolicyOverride.$Shape} NotificationTriggerPolicyOverride
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Contact.NotificationTriggerPolicyOverride & d2d_sync.Contact.NotificationTriggerPolicyOverride.$Shape;
        }
        namespace NotificationTriggerPolicyOverride {
            /** Properties of a NotificationTriggerPolicyOverride. */
            interface $Properties {
                /** NotificationTriggerPolicyOverride default */
                "default"?: (common.Unit | null);
                /** NotificationTriggerPolicyOverride policy */
                policy?: (d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy | null);
                /** NotificationTriggerPolicyOverride override */
                override?: ("default" | "policy");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a NotificationTriggerPolicyOverride. */
            type $Shape = {
                "default"?: common.Unit.$Shape | null;
                policy?: d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                override?: undefined;
                "default"?: null;
                policy?: null;
            } | {
                override?: "default";
                "default": common.Unit.$Shape;
                policy?: null;
            } | {
                override?: "policy";
                "default"?: null;
                policy: d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.$Shape;
            }));
            /**
             * Properties of a Policy.
             * @deprecated Use d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.$Properties instead.
             */
            interface IPolicy extends d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.$Properties {
            }
            type PolicyEncodable = types.WeakOpaque<IPolicy, {
                readonly PolicyEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Policy. */
            class Policy {
                /**
                 * Constructs a new Policy.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Policy policy. */
                policy: d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.NotificationTriggerPolicy;
                /** Policy expiresAt. */
                expiresAt?: (Long | null);
                /**
                 * Encodes the specified Policy message. Does not implicitly {@link d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.verify|verify} messages.
                 * @param message Policy message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: d2d_sync.Contact.NotificationTriggerPolicyOverride.PolicyEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Policy message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy & d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.$Shape} Policy
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy & d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.$Shape;
            }
            namespace Policy {
                /** Properties of a Policy. */
                interface $Properties {
                    /** Policy policy */
                    policy?: (d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.NotificationTriggerPolicy | null);
                    /** Policy expiresAt */
                    expiresAt?: (Long | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Policy. */
                type $Shape = d2d_sync.Contact.NotificationTriggerPolicyOverride.Policy.$Properties;
                /** NotificationTriggerPolicy enum. */
                enum NotificationTriggerPolicy {
                    /** NEVER value */
                    NEVER = 0
                }
            }
        }
        /**
         * Properties of a DeprecatedNotificationSoundPolicyOverride.
         * @deprecated Use d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride.$Properties instead.
         */
        interface IDeprecatedNotificationSoundPolicyOverride extends d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride.$Properties {
        }
        type DeprecatedNotificationSoundPolicyOverrideEncodable = types.WeakOpaque<IDeprecatedNotificationSoundPolicyOverride, {
            readonly DeprecatedNotificationSoundPolicyOverrideEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a DeprecatedNotificationSoundPolicyOverride. */
        class DeprecatedNotificationSoundPolicyOverride {
            /**
             * Constructs a new DeprecatedNotificationSoundPolicyOverride.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** DeprecatedNotificationSoundPolicyOverride default. */
            default?: (common.Unit | null);
            /** DeprecatedNotificationSoundPolicyOverride override. */
            override?: "default";
            /**
             * Encodes the specified DeprecatedNotificationSoundPolicyOverride message. Does not implicitly {@link d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride.verify|verify} messages.
             * @param message DeprecatedNotificationSoundPolicyOverride message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverrideEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a DeprecatedNotificationSoundPolicyOverride message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride & d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride.$Shape} DeprecatedNotificationSoundPolicyOverride
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride & d2d_sync.Contact.DeprecatedNotificationSoundPolicyOverride.$Shape;
        }
        namespace DeprecatedNotificationSoundPolicyOverride {
            /** Properties of a DeprecatedNotificationSoundPolicyOverride. */
            interface $Properties {
                /** DeprecatedNotificationSoundPolicyOverride default */
                "default"?: (common.Unit | null);
                /** DeprecatedNotificationSoundPolicyOverride override */
                override?: "default";
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a DeprecatedNotificationSoundPolicyOverride. */
            type $Shape = {
                "default"?: common.Unit.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                override?: undefined;
                "default"?: null;
            } | {
                override?: "default";
                "default": common.Unit.$Shape;
            }));
        }
    }
    /**
     * Properties of a Group.
     * @deprecated Use d2d_sync.Group.$Properties instead.
     */
    interface IGroup extends d2d_sync.Group.$Properties {
    }
    type GroupEncodable = types.WeakOpaque<IGroup, {
        readonly GroupEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Group. */
    class Group {
        /**
         * Constructs a new Group.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_sync.Group.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Group groupIdentity. */
        groupIdentity?: (common.GroupIdentity | null);
        /** Group name. */
        name?: (string | null);
        /** Group createdAt. */
        createdAt?: (Long | null);
        /** Group userState. */
        userState?: (d2d_sync.Group.UserState | null);
        /** Group profilePicture. */
        profilePicture?: (common.DeltaImage | null);
        /** Group memberIdentities. */
        memberIdentities?: (common.Identities | null);
        /** Group notificationTriggerPolicyOverride. */
        notificationTriggerPolicyOverride?: (d2d_sync.Group.NotificationTriggerPolicyOverride | null);
        /** Group deprecatedNotificationSoundPolicyOverride. */
        deprecatedNotificationSoundPolicyOverride?: (d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride | null);
        /** Group conversationCategory. */
        conversationCategory?: (d2d_sync.ConversationCategory | null);
        /** Group conversationVisibility. */
        conversationVisibility?: (d2d_sync.ConversationVisibility | null);
        /**
         * Encodes the specified Group message. Does not implicitly {@link d2d_sync.Group.verify|verify} messages.
         * @param message Group message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_sync.GroupEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Group message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_sync.Group & d2d_sync.Group.$Shape} Group
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Group & d2d_sync.Group.$Shape;
    }
    namespace Group {
        /** Properties of a Group. */
        interface $Properties {
            /** Group groupIdentity */
            groupIdentity?: (common.GroupIdentity | null);
            /** Group name */
            name?: (string | null);
            /** Group createdAt */
            createdAt?: (Long | null);
            /** Group userState */
            userState?: (d2d_sync.Group.UserState | null);
            /** Group profilePicture */
            profilePicture?: (common.DeltaImage | null);
            /** Group memberIdentities */
            memberIdentities?: (common.Identities | null);
            /** Group notificationTriggerPolicyOverride */
            notificationTriggerPolicyOverride?: (d2d_sync.Group.NotificationTriggerPolicyOverride | null);
            /** Group deprecatedNotificationSoundPolicyOverride */
            deprecatedNotificationSoundPolicyOverride?: (d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride | null);
            /** Group conversationCategory */
            conversationCategory?: (d2d_sync.ConversationCategory | null);
            /** Group conversationVisibility */
            conversationVisibility?: (d2d_sync.ConversationVisibility | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Group. */
        type $Shape = {
            groupIdentity?: common.GroupIdentity.$Shape | null;
            name?: string | null;
            createdAt?: Long | null;
            userState?: d2d_sync.Group.UserState | null;
            profilePicture?: common.DeltaImage.$Shape | null;
            memberIdentities?: common.Identities.$Shape | null;
            notificationTriggerPolicyOverride?: d2d_sync.Group.NotificationTriggerPolicyOverride.$Shape | null;
            deprecatedNotificationSoundPolicyOverride?: d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride.$Shape | null;
            conversationCategory?: d2d_sync.ConversationCategory | null;
            conversationVisibility?: d2d_sync.ConversationVisibility | null;
            $unknowns?: readonly Uint8Array[];
        };
        /** UserState enum. */
        enum UserState {
            /** MEMBER value */
            MEMBER = 0,
            /** KICKED value */
            KICKED = 1,
            /** LEFT value */
            LEFT = 2
        }
        /**
         * Properties of a NotificationTriggerPolicyOverride.
         * @deprecated Use d2d_sync.Group.NotificationTriggerPolicyOverride.$Properties instead.
         */
        interface INotificationTriggerPolicyOverride extends d2d_sync.Group.NotificationTriggerPolicyOverride.$Properties {
        }
        type NotificationTriggerPolicyOverrideEncodable = types.WeakOpaque<INotificationTriggerPolicyOverride, {
            readonly NotificationTriggerPolicyOverrideEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a NotificationTriggerPolicyOverride. */
        class NotificationTriggerPolicyOverride {
            /**
             * Constructs a new NotificationTriggerPolicyOverride.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.Group.NotificationTriggerPolicyOverride.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** NotificationTriggerPolicyOverride default. */
            default?: (common.Unit | null);
            /** NotificationTriggerPolicyOverride policy. */
            policy?: (d2d_sync.Group.NotificationTriggerPolicyOverride.Policy | null);
            /** NotificationTriggerPolicyOverride override. */
            override?: ("default" | "policy");
            /**
             * Encodes the specified NotificationTriggerPolicyOverride message. Does not implicitly {@link d2d_sync.Group.NotificationTriggerPolicyOverride.verify|verify} messages.
             * @param message NotificationTriggerPolicyOverride message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.Group.NotificationTriggerPolicyOverrideEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a NotificationTriggerPolicyOverride message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.Group.NotificationTriggerPolicyOverride & d2d_sync.Group.NotificationTriggerPolicyOverride.$Shape} NotificationTriggerPolicyOverride
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Group.NotificationTriggerPolicyOverride & d2d_sync.Group.NotificationTriggerPolicyOverride.$Shape;
        }
        namespace NotificationTriggerPolicyOverride {
            /** Properties of a NotificationTriggerPolicyOverride. */
            interface $Properties {
                /** NotificationTriggerPolicyOverride default */
                "default"?: (common.Unit | null);
                /** NotificationTriggerPolicyOverride policy */
                policy?: (d2d_sync.Group.NotificationTriggerPolicyOverride.Policy | null);
                /** NotificationTriggerPolicyOverride override */
                override?: ("default" | "policy");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a NotificationTriggerPolicyOverride. */
            type $Shape = {
                "default"?: common.Unit.$Shape | null;
                policy?: d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                override?: undefined;
                "default"?: null;
                policy?: null;
            } | {
                override?: "default";
                "default": common.Unit.$Shape;
                policy?: null;
            } | {
                override?: "policy";
                "default"?: null;
                policy: d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.$Shape;
            }));
            /**
             * Properties of a Policy.
             * @deprecated Use d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.$Properties instead.
             */
            interface IPolicy extends d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.$Properties {
            }
            type PolicyEncodable = types.WeakOpaque<IPolicy, {
                readonly PolicyEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Policy. */
            class Policy {
                /**
                 * Constructs a new Policy.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Policy policy. */
                policy: d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.NotificationTriggerPolicy;
                /** Policy expiresAt. */
                expiresAt?: (Long | null);
                /**
                 * Encodes the specified Policy message. Does not implicitly {@link d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.verify|verify} messages.
                 * @param message Policy message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: d2d_sync.Group.NotificationTriggerPolicyOverride.PolicyEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Policy message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {d2d_sync.Group.NotificationTriggerPolicyOverride.Policy & d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.$Shape} Policy
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Group.NotificationTriggerPolicyOverride.Policy & d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.$Shape;
            }
            namespace Policy {
                /** Properties of a Policy. */
                interface $Properties {
                    /** Policy policy */
                    policy?: (d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.NotificationTriggerPolicy | null);
                    /** Policy expiresAt */
                    expiresAt?: (Long | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Policy. */
                type $Shape = d2d_sync.Group.NotificationTriggerPolicyOverride.Policy.$Properties;
                /** NotificationTriggerPolicy enum. */
                enum NotificationTriggerPolicy {
                    /** MENTIONED value */
                    MENTIONED = 0,
                    /** NEVER value */
                    NEVER = 1
                }
            }
        }
        /**
         * Properties of a DeprecatedNotificationSoundPolicyOverride.
         * @deprecated Use d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride.$Properties instead.
         */
        interface IDeprecatedNotificationSoundPolicyOverride extends d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride.$Properties {
        }
        type DeprecatedNotificationSoundPolicyOverrideEncodable = types.WeakOpaque<IDeprecatedNotificationSoundPolicyOverride, {
            readonly DeprecatedNotificationSoundPolicyOverrideEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a DeprecatedNotificationSoundPolicyOverride. */
        class DeprecatedNotificationSoundPolicyOverride {
            /**
             * Constructs a new DeprecatedNotificationSoundPolicyOverride.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** DeprecatedNotificationSoundPolicyOverride default. */
            default?: (common.Unit | null);
            /** DeprecatedNotificationSoundPolicyOverride override. */
            override?: "default";
            /**
             * Encodes the specified DeprecatedNotificationSoundPolicyOverride message. Does not implicitly {@link d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride.verify|verify} messages.
             * @param message DeprecatedNotificationSoundPolicyOverride message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_sync.Group.DeprecatedNotificationSoundPolicyOverrideEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a DeprecatedNotificationSoundPolicyOverride message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride & d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride.$Shape} DeprecatedNotificationSoundPolicyOverride
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride & d2d_sync.Group.DeprecatedNotificationSoundPolicyOverride.$Shape;
        }
        namespace DeprecatedNotificationSoundPolicyOverride {
            /** Properties of a DeprecatedNotificationSoundPolicyOverride. */
            interface $Properties {
                /** DeprecatedNotificationSoundPolicyOverride default */
                "default"?: (common.Unit | null);
                /** DeprecatedNotificationSoundPolicyOverride override */
                override?: "default";
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a DeprecatedNotificationSoundPolicyOverride. */
            type $Shape = {
                "default"?: common.Unit.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                override?: undefined;
                "default"?: null;
            } | {
                override?: "default";
                "default": common.Unit.$Shape;
            }));
        }
    }
    /**
     * Properties of a DistributionList.
     * @deprecated Use d2d_sync.DistributionList.$Properties instead.
     */
    interface IDistributionList extends d2d_sync.DistributionList.$Properties {
    }
    type DistributionListEncodable = types.WeakOpaque<IDistributionList, {
        readonly DistributionListEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DistributionList. */
    class DistributionList {
        /**
         * Constructs a new DistributionList.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_sync.DistributionList.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DistributionList distributionListId. */
        distributionListId: Long;
        /** DistributionList name. */
        name?: (string | null);
        /** DistributionList createdAt. */
        createdAt?: (Long | null);
        /** DistributionList memberIdentities. */
        memberIdentities?: (common.Identities | null);
        /** DistributionList conversationCategory. */
        conversationCategory?: (d2d_sync.ConversationCategory | null);
        /** DistributionList conversationVisibility. */
        conversationVisibility?: (d2d_sync.ConversationVisibility | null);
        /**
         * Encodes the specified DistributionList message. Does not implicitly {@link d2d_sync.DistributionList.verify|verify} messages.
         * @param message DistributionList message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_sync.DistributionListEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DistributionList message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_sync.DistributionList & d2d_sync.DistributionList.$Shape} DistributionList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.DistributionList & d2d_sync.DistributionList.$Shape;
    }
    namespace DistributionList {
        /** Properties of a DistributionList. */
        interface $Properties {
            /** DistributionList distributionListId */
            distributionListId?: (Long | null);
            /** DistributionList name */
            name?: (string | null);
            /** DistributionList createdAt */
            createdAt?: (Long | null);
            /** DistributionList memberIdentities */
            memberIdentities?: (common.Identities | null);
            /** DistributionList conversationCategory */
            conversationCategory?: (d2d_sync.ConversationCategory | null);
            /** DistributionList conversationVisibility */
            conversationVisibility?: (d2d_sync.ConversationVisibility | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a DistributionList. */
        type $Shape = d2d_sync.DistributionList.$Properties;
    }
    /**
     * Properties of a Settings.
     * @deprecated Use d2d_sync.Settings.$Properties instead.
     */
    interface ISettings extends d2d_sync.Settings.$Properties {
    }
    type SettingsEncodable = types.WeakOpaque<ISettings, {
        readonly SettingsEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Settings. */
    class Settings {
        /**
         * Constructs a new Settings.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_sync.Settings.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Settings contactSyncPolicy. */
        contactSyncPolicy?: (d2d_sync.Settings.ContactSyncPolicy | null);
        /** Settings unknownContactPolicy. */
        unknownContactPolicy?: (d2d_sync.Settings.UnknownContactPolicy | null);
        /** Settings readReceiptPolicy. */
        readReceiptPolicy?: (d2d_sync.ReadReceiptPolicy | null);
        /** Settings typingIndicatorPolicy. */
        typingIndicatorPolicy?: (d2d_sync.TypingIndicatorPolicy | null);
        /** Settings o2oCallPolicy. */
        o2oCallPolicy?: (d2d_sync.Settings.O2oCallPolicy | null);
        /** Settings o2oCallConnectionPolicy. */
        o2oCallConnectionPolicy?: (d2d_sync.Settings.O2oCallConnectionPolicy | null);
        /** Settings o2oCallVideoPolicy. */
        o2oCallVideoPolicy?: (d2d_sync.Settings.O2oCallVideoPolicy | null);
        /** Settings groupCallPolicy. */
        groupCallPolicy?: (d2d_sync.Settings.GroupCallPolicy | null);
        /** Settings screenshotPolicy. */
        screenshotPolicy?: (d2d_sync.Settings.ScreenshotPolicy | null);
        /** Settings keyboardDataCollectionPolicy. */
        keyboardDataCollectionPolicy?: (d2d_sync.Settings.KeyboardDataCollectionPolicy | null);
        /** Settings blockedIdentities. */
        blockedIdentities?: (common.Identities | null);
        /** Settings excludeFromSyncIdentities. */
        excludeFromSyncIdentities?: (common.Identities | null);
        /**
         * Encodes the specified Settings message. Does not implicitly {@link d2d_sync.Settings.verify|verify} messages.
         * @param message Settings message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_sync.SettingsEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Settings message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_sync.Settings & d2d_sync.Settings.$Shape} Settings
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_sync.Settings & d2d_sync.Settings.$Shape;
    }
    namespace Settings {
        /** Properties of a Settings. */
        interface $Properties {
            /** Settings contactSyncPolicy */
            contactSyncPolicy?: (d2d_sync.Settings.ContactSyncPolicy | null);
            /** Settings unknownContactPolicy */
            unknownContactPolicy?: (d2d_sync.Settings.UnknownContactPolicy | null);
            /** Settings readReceiptPolicy */
            readReceiptPolicy?: (d2d_sync.ReadReceiptPolicy | null);
            /** Settings typingIndicatorPolicy */
            typingIndicatorPolicy?: (d2d_sync.TypingIndicatorPolicy | null);
            /** Settings o2oCallPolicy */
            o2oCallPolicy?: (d2d_sync.Settings.O2oCallPolicy | null);
            /** Settings o2oCallConnectionPolicy */
            o2oCallConnectionPolicy?: (d2d_sync.Settings.O2oCallConnectionPolicy | null);
            /** Settings o2oCallVideoPolicy */
            o2oCallVideoPolicy?: (d2d_sync.Settings.O2oCallVideoPolicy | null);
            /** Settings groupCallPolicy */
            groupCallPolicy?: (d2d_sync.Settings.GroupCallPolicy | null);
            /** Settings screenshotPolicy */
            screenshotPolicy?: (d2d_sync.Settings.ScreenshotPolicy | null);
            /** Settings keyboardDataCollectionPolicy */
            keyboardDataCollectionPolicy?: (d2d_sync.Settings.KeyboardDataCollectionPolicy | null);
            /** Settings blockedIdentities */
            blockedIdentities?: (common.Identities | null);
            /** Settings excludeFromSyncIdentities */
            excludeFromSyncIdentities?: (common.Identities | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Settings. */
        type $Shape = d2d_sync.Settings.$Properties;
        /** ContactSyncPolicy enum. */
        enum ContactSyncPolicy {
            /** NOT_SYNCED value */
            NOT_SYNCED = 0,
            /** SYNC value */
            SYNC = 1
        }
        /** UnknownContactPolicy enum. */
        enum UnknownContactPolicy {
            /** ALLOW_UNKNOWN value */
            ALLOW_UNKNOWN = 0,
            /** BLOCK_UNKNOWN value */
            BLOCK_UNKNOWN = 1
        }
        /** O2oCallPolicy enum. */
        enum O2oCallPolicy {
            /** ALLOW_O2O_CALL value */
            ALLOW_O2O_CALL = 0,
            /** DENY_O2O_CALL value */
            DENY_O2O_CALL = 1
        }
        /** O2oCallConnectionPolicy enum. */
        enum O2oCallConnectionPolicy {
            /** ALLOW_DIRECT_CONNECTION value */
            ALLOW_DIRECT_CONNECTION = 0,
            /** REQUIRE_RELAYED_CONNECTION value */
            REQUIRE_RELAYED_CONNECTION = 1
        }
        /** O2oCallVideoPolicy enum. */
        enum O2oCallVideoPolicy {
            /** ALLOW_VIDEO value */
            ALLOW_VIDEO = 0,
            /** DENY_VIDEO value */
            DENY_VIDEO = 1
        }
        /** GroupCallPolicy enum. */
        enum GroupCallPolicy {
            /** ALLOW_GROUP_CALL value */
            ALLOW_GROUP_CALL = 0,
            /** DENY_GROUP_CALL value */
            DENY_GROUP_CALL = 1
        }
        /** ScreenshotPolicy enum. */
        enum ScreenshotPolicy {
            /** ALLOW_SCREENSHOT value */
            ALLOW_SCREENSHOT = 0,
            /** DENY_SCREENSHOT value */
            DENY_SCREENSHOT = 1
        }
        /** KeyboardDataCollectionPolicy enum. */
        enum KeyboardDataCollectionPolicy {
            /** ALLOW_DATA_COLLECTION value */
            ALLOW_DATA_COLLECTION = 0,
            /** DENY_DATA_COLLECTION value */
            DENY_DATA_COLLECTION = 1
        }
    }
}
/** Namespace directory. */
export namespace directory {
    /**
     * Properties of a WorkProperties.
     * @deprecated Use directory.WorkProperties.$Properties instead.
     */
    interface IWorkProperties extends directory.WorkProperties.$Properties {
    }
    type WorkPropertiesEncodable = types.WeakOpaque<IWorkProperties, {
        readonly WorkPropertiesEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a WorkProperties. */
    class WorkProperties {
        /**
         * Constructs a new WorkProperties.
         * @param [properties] Properties to set
         */
        constructor(properties?: directory.WorkProperties.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** WorkProperties availabilityStatus. */
        availabilityStatus?: (d2d_sync.WorkAvailabilityStatus | null);
        /**
         * Encodes the specified WorkProperties message. Does not implicitly {@link directory.WorkProperties.verify|verify} messages.
         * @param message WorkProperties message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: directory.WorkPropertiesEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a WorkProperties message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {directory.WorkProperties & directory.WorkProperties.$Shape} WorkProperties
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): directory.WorkProperties & directory.WorkProperties.$Shape;
    }
    namespace WorkProperties {
        /** Properties of a WorkProperties. */
        interface $Properties {
            /** WorkProperties availabilityStatus */
            availabilityStatus?: (d2d_sync.WorkAvailabilityStatus | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a WorkProperties. */
        type $Shape = directory.WorkProperties.$Properties;
    }
}
/** Namespace group_call. */
export namespace group_call {
    /**
     * Properties of a CallState.
     * @deprecated Use group_call.CallState.$Properties instead.
     */
    interface ICallState extends group_call.CallState.$Properties {
    }
    type CallStateEncodable = types.WeakOpaque<ICallState, {
        readonly CallStateEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a CallState. */
    class CallState {
        /**
         * Constructs a new CallState.
         * @param [properties] Properties to set
         */
        constructor(properties?: group_call.CallState.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** CallState padding. */
        padding: Uint8Array;
        /** CallState stateCreatedBy. */
        stateCreatedBy: number;
        /** CallState stateCreatedAt. */
        stateCreatedAt: Long;
        /** CallState participants. */
        participants: {
            [k: string]: group_call.CallState.Participant;
        };
        /**
         * Encodes the specified CallState message. Does not implicitly {@link group_call.CallState.verify|verify} messages.
         * @param message CallState message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: group_call.CallStateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a CallState message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {group_call.CallState & group_call.CallState.$Shape} CallState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.CallState & group_call.CallState.$Shape;
    }
    namespace CallState {
        /** Properties of a CallState. */
        interface $Properties {
            /** CallState padding */
            padding?: (Uint8Array | null);
            /** CallState stateCreatedBy */
            stateCreatedBy?: (number | null);
            /** CallState stateCreatedAt */
            stateCreatedAt?: (Long | null);
            /** CallState participants */
            participants?: ({
                [k: string]: group_call.CallState.Participant;
            } | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a CallState. */
        type $Shape = {
            padding?: Uint8Array | null;
            stateCreatedBy?: number | null;
            stateCreatedAt?: Long | null;
            participants?: {
                [k: string]: group_call.CallState.Participant.$Shape;
            } | null;
            $unknowns?: readonly Uint8Array[];
        };
        /**
         * Properties of a Participant.
         * @deprecated Use group_call.CallState.Participant.$Properties instead.
         */
        interface IParticipant extends group_call.CallState.Participant.$Properties {
        }
        type ParticipantEncodable = types.WeakOpaque<IParticipant, {
            readonly ParticipantEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Participant. */
        class Participant {
            /**
             * Constructs a new Participant.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.CallState.Participant.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Participant participationState. */
            participationState: group_call.CallState.Participant.ParticipationState;
            /** Participant threema. */
            threema?: (group_call.CallState.Participant.Normal | null);
            /** Participant guest. */
            guest?: (group_call.CallState.Participant.Guest | null);
            /** Participant participant. */
            participant?: ("threema" | "guest");
            /**
             * Encodes the specified Participant message. Does not implicitly {@link group_call.CallState.Participant.verify|verify} messages.
             * @param message Participant message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.CallState.ParticipantEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Participant message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.CallState.Participant & group_call.CallState.Participant.$Shape} Participant
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.CallState.Participant & group_call.CallState.Participant.$Shape;
        }
        namespace Participant {
            /** Properties of a Participant. */
            interface $Properties {
                /** Participant participationState */
                participationState?: (group_call.CallState.Participant.ParticipationState | null);
                /** Participant threema */
                threema?: (group_call.CallState.Participant.Normal | null);
                /** Participant guest */
                guest?: (group_call.CallState.Participant.Guest | null);
                /** Participant participant */
                participant?: ("threema" | "guest");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a Participant. */
            type $Shape = {
                participationState?: group_call.CallState.Participant.ParticipationState | null;
                threema?: group_call.CallState.Participant.Normal.$Shape | null;
                guest?: group_call.CallState.Participant.Guest.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                participant?: undefined;
                threema?: null;
                guest?: null;
            } | {
                participant?: "threema";
                threema: group_call.CallState.Participant.Normal.$Shape;
                guest?: null;
            } | {
                participant?: "guest";
                threema?: null;
                guest: group_call.CallState.Participant.Guest.$Shape;
            }));
            /** ParticipationState enum. */
            enum ParticipationState {
                /** PARTICIPATING value */
                PARTICIPATING = 0,
                /** AWAITING_MODERATOR_APPROVAL value */
                AWAITING_MODERATOR_APPROVAL = 1
            }
            /**
             * Properties of a Normal.
             * @deprecated Use group_call.CallState.Participant.Normal.$Properties instead.
             */
            interface INormal extends group_call.CallState.Participant.Normal.$Properties {
            }
            type NormalEncodable = types.WeakOpaque<INormal, {
                readonly NormalEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Normal. */
            class Normal {
                /**
                 * Constructs a new Normal.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.CallState.Participant.Normal.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Normal identity. */
                identity: string;
                /** Normal nickname. */
                nickname: string;
                /**
                 * Encodes the specified Normal message. Does not implicitly {@link group_call.CallState.Participant.Normal.verify|verify} messages.
                 * @param message Normal message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.CallState.Participant.NormalEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Normal message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.CallState.Participant.Normal & group_call.CallState.Participant.Normal.$Shape} Normal
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.CallState.Participant.Normal & group_call.CallState.Participant.Normal.$Shape;
            }
            namespace Normal {
                /** Properties of a Normal. */
                interface $Properties {
                    /** Normal identity */
                    identity?: (string | null);
                    /** Normal nickname */
                    nickname?: (string | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Normal. */
                type $Shape = group_call.CallState.Participant.Normal.$Properties;
            }
            /**
             * Properties of a Guest.
             * @deprecated Use group_call.CallState.Participant.Guest.$Properties instead.
             */
            interface IGuest extends group_call.CallState.Participant.Guest.$Properties {
            }
            type GuestEncodable = types.WeakOpaque<IGuest, {
                readonly GuestEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Guest. */
            class Guest {
                /**
                 * Constructs a new Guest.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.CallState.Participant.Guest.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Guest name. */
                name: string;
                /**
                 * Encodes the specified Guest message. Does not implicitly {@link group_call.CallState.Participant.Guest.verify|verify} messages.
                 * @param message Guest message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.CallState.Participant.GuestEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Guest message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.CallState.Participant.Guest & group_call.CallState.Participant.Guest.$Shape} Guest
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.CallState.Participant.Guest & group_call.CallState.Participant.Guest.$Shape;
            }
            namespace Guest {
                /** Properties of a Guest. */
                interface $Properties {
                    /** Guest name */
                    name?: (string | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Guest. */
                type $Shape = group_call.CallState.Participant.Guest.$Properties;
            }
        }
    }
    /** SupportedFeature enum. */
    enum SupportedFeature {
        /** BASE value */
        BASE = 0,
        /** SCREEN_SHARE value */
        SCREEN_SHARE = 1
    }
    /**
     * Properties of a SfuHttpRequest.
     * @deprecated Use group_call.SfuHttpRequest.$Properties instead.
     */
    interface ISfuHttpRequest extends group_call.SfuHttpRequest.$Properties {
    }
    type SfuHttpRequestEncodable = types.WeakOpaque<ISfuHttpRequest, {
        readonly SfuHttpRequestEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a SfuHttpRequest. */
    class SfuHttpRequest {
        /**
         * Constructs a new SfuHttpRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: group_call.SfuHttpRequest.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified SfuHttpRequest message. Does not implicitly {@link group_call.SfuHttpRequest.verify|verify} messages.
         * @param message SfuHttpRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: group_call.SfuHttpRequestEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a SfuHttpRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {group_call.SfuHttpRequest & group_call.SfuHttpRequest.$Shape} SfuHttpRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuHttpRequest & group_call.SfuHttpRequest.$Shape;
    }
    namespace SfuHttpRequest {
        /** Properties of a SfuHttpRequest. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a SfuHttpRequest. */
        type $Shape = group_call.SfuHttpRequest.$Properties;
        /**
         * Properties of a Peek.
         * @deprecated Use group_call.SfuHttpRequest.Peek.$Properties instead.
         */
        interface IPeek extends group_call.SfuHttpRequest.Peek.$Properties {
        }
        type PeekEncodable = types.WeakOpaque<IPeek, {
            readonly PeekEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Peek. */
        class Peek {
            /**
             * Constructs a new Peek.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuHttpRequest.Peek.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Peek callId. */
            callId: Uint8Array;
            /**
             * Encodes the specified Peek message. Does not implicitly {@link group_call.SfuHttpRequest.Peek.verify|verify} messages.
             * @param message Peek message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuHttpRequest.PeekEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Peek message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuHttpRequest.Peek & group_call.SfuHttpRequest.Peek.$Shape} Peek
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuHttpRequest.Peek & group_call.SfuHttpRequest.Peek.$Shape;
        }
        namespace Peek {
            /** Properties of a Peek. */
            interface $Properties {
                /** Peek callId */
                callId?: (Uint8Array | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Peek. */
            type $Shape = group_call.SfuHttpRequest.Peek.$Properties;
        }
        /**
         * Properties of a Join.
         * @deprecated Use group_call.SfuHttpRequest.Join.$Properties instead.
         */
        interface IJoin extends group_call.SfuHttpRequest.Join.$Properties {
        }
        type JoinEncodable = types.WeakOpaque<IJoin, {
            readonly JoinEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Join. */
        class Join {
            /**
             * Constructs a new Join.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuHttpRequest.Join.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Join callId. */
            callId: Uint8Array;
            /** Join protocolVersion. */
            protocolVersion: number;
            /** Join dtlsFingerprint. */
            dtlsFingerprint: Uint8Array;
            /**
             * Encodes the specified Join message. Does not implicitly {@link group_call.SfuHttpRequest.Join.verify|verify} messages.
             * @param message Join message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuHttpRequest.JoinEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Join message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuHttpRequest.Join & group_call.SfuHttpRequest.Join.$Shape} Join
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuHttpRequest.Join & group_call.SfuHttpRequest.Join.$Shape;
        }
        namespace Join {
            /** Properties of a Join. */
            interface $Properties {
                /** Join callId */
                callId?: (Uint8Array | null);
                /** Join protocolVersion */
                protocolVersion?: (number | null);
                /** Join dtlsFingerprint */
                dtlsFingerprint?: (Uint8Array | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Join. */
            type $Shape = group_call.SfuHttpRequest.Join.$Properties;
        }
    }
    /**
     * Properties of a SfuHttpResponse.
     * @deprecated Use group_call.SfuHttpResponse.$Properties instead.
     */
    interface ISfuHttpResponse extends group_call.SfuHttpResponse.$Properties {
    }
    type SfuHttpResponseEncodable = types.WeakOpaque<ISfuHttpResponse, {
        readonly SfuHttpResponseEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a SfuHttpResponse. */
    class SfuHttpResponse {
        /**
         * Constructs a new SfuHttpResponse.
         * @param [properties] Properties to set
         */
        constructor(properties?: group_call.SfuHttpResponse.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified SfuHttpResponse message. Does not implicitly {@link group_call.SfuHttpResponse.verify|verify} messages.
         * @param message SfuHttpResponse message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: group_call.SfuHttpResponseEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a SfuHttpResponse message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {group_call.SfuHttpResponse & group_call.SfuHttpResponse.$Shape} SfuHttpResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuHttpResponse & group_call.SfuHttpResponse.$Shape;
    }
    namespace SfuHttpResponse {
        /** Properties of a SfuHttpResponse. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a SfuHttpResponse. */
        type $Shape = group_call.SfuHttpResponse.$Properties;
        /**
         * Properties of a Peek.
         * @deprecated Use group_call.SfuHttpResponse.Peek.$Properties instead.
         */
        interface IPeek extends group_call.SfuHttpResponse.Peek.$Properties {
        }
        type PeekEncodable = types.WeakOpaque<IPeek, {
            readonly PeekEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Peek. */
        class Peek {
            /**
             * Constructs a new Peek.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuHttpResponse.Peek.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Peek startedAt. */
            startedAt: Long;
            /** Peek maxParticipants. */
            maxParticipants: number;
            /** Peek encryptedCallState. */
            encryptedCallState?: (Uint8Array | null);
            /**
             * Encodes the specified Peek message. Does not implicitly {@link group_call.SfuHttpResponse.Peek.verify|verify} messages.
             * @param message Peek message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuHttpResponse.PeekEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Peek message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuHttpResponse.Peek & group_call.SfuHttpResponse.Peek.$Shape} Peek
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuHttpResponse.Peek & group_call.SfuHttpResponse.Peek.$Shape;
        }
        namespace Peek {
            /** Properties of a Peek. */
            interface $Properties {
                /** Peek startedAt */
                startedAt?: (Long | null);
                /** Peek maxParticipants */
                maxParticipants?: (number | null);
                /** Peek encryptedCallState */
                encryptedCallState?: (Uint8Array | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Peek. */
            type $Shape = group_call.SfuHttpResponse.Peek.$Properties;
        }
        /**
         * Properties of a Join.
         * @deprecated Use group_call.SfuHttpResponse.Join.$Properties instead.
         */
        interface IJoin extends group_call.SfuHttpResponse.Join.$Properties {
        }
        type JoinEncodable = types.WeakOpaque<IJoin, {
            readonly JoinEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Join. */
        class Join {
            /**
             * Constructs a new Join.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuHttpResponse.Join.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Join startedAt. */
            startedAt: Long;
            /** Join maxParticipants. */
            maxParticipants: number;
            /** Join participantId. */
            participantId: number;
            /** Join participantUid. */
            participantUid: Uint8Array;
            /** Join addresses. */
            addresses: readonly group_call.SfuHttpResponse.Join.Address[];
            /** Join iceUsernameFragment. */
            iceUsernameFragment: string;
            /** Join icePassword. */
            icePassword: string;
            /** Join dtlsFingerprint. */
            dtlsFingerprint: Uint8Array;
            /** Join rtpHeaderExtensionIds. */
            rtpHeaderExtensionIds?: (group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds | null);
            /** Join supportedFeatures. */
            supportedFeatures: Long;
            /**
             * Encodes the specified Join message. Does not implicitly {@link group_call.SfuHttpResponse.Join.verify|verify} messages.
             * @param message Join message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuHttpResponse.JoinEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Join message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuHttpResponse.Join & group_call.SfuHttpResponse.Join.$Shape} Join
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuHttpResponse.Join & group_call.SfuHttpResponse.Join.$Shape;
        }
        namespace Join {
            /** Properties of a Join. */
            interface $Properties {
                /** Join startedAt */
                startedAt?: (Long | null);
                /** Join maxParticipants */
                maxParticipants?: (number | null);
                /** Join participantId */
                participantId?: (number | null);
                /** Join participantUid */
                participantUid?: (Uint8Array | null);
                /** Join addresses */
                addresses?: (readonly group_call.SfuHttpResponse.Join.Address[] | null);
                /** Join iceUsernameFragment */
                iceUsernameFragment?: (string | null);
                /** Join icePassword */
                icePassword?: (string | null);
                /** Join dtlsFingerprint */
                dtlsFingerprint?: (Uint8Array | null);
                /** Join rtpHeaderExtensionIds */
                rtpHeaderExtensionIds?: (group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds | null);
                /** Join supportedFeatures */
                supportedFeatures?: (Long | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Join. */
            type $Shape = group_call.SfuHttpResponse.Join.$Properties;
            /**
             * Properties of an Address.
             * @deprecated Use group_call.SfuHttpResponse.Join.Address.$Properties instead.
             */
            interface IAddress extends group_call.SfuHttpResponse.Join.Address.$Properties {
            }
            type AddressEncodable = types.WeakOpaque<IAddress, {
                readonly AddressEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Address. */
            class Address {
                /**
                 * Constructs a new Address.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.SfuHttpResponse.Join.Address.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Address protocol. */
                protocol: group_call.SfuHttpResponse.Join.Address.Protocol;
                /** Address port. */
                port: number;
                /** Address ip. */
                ip: string;
                /**
                 * Encodes the specified Address message. Does not implicitly {@link group_call.SfuHttpResponse.Join.Address.verify|verify} messages.
                 * @param message Address message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.SfuHttpResponse.Join.AddressEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Address message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.SfuHttpResponse.Join.Address & group_call.SfuHttpResponse.Join.Address.$Shape} Address
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuHttpResponse.Join.Address & group_call.SfuHttpResponse.Join.Address.$Shape;
            }
            namespace Address {
                /** Properties of an Address. */
                interface $Properties {
                    /** Address protocol */
                    protocol?: (group_call.SfuHttpResponse.Join.Address.Protocol | null);
                    /** Address port */
                    port?: (number | null);
                    /** Address ip */
                    ip?: (string | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Address. */
                type $Shape = group_call.SfuHttpResponse.Join.Address.$Properties;
                /** Protocol enum. */
                enum Protocol {
                    /** UDP value */
                    UDP = 0
                }
            }
            /**
             * Properties of a RtpHeaderExtensionIds.
             * @deprecated Use group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds.$Properties instead.
             */
            interface IRtpHeaderExtensionIds extends group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds.$Properties {
            }
            type RtpHeaderExtensionIdsEncodable = types.WeakOpaque<IRtpHeaderExtensionIds, {
                readonly RtpHeaderExtensionIdsEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a RtpHeaderExtensionIds. */
            class RtpHeaderExtensionIds {
                /**
                 * Constructs a new RtpHeaderExtensionIds.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** RtpHeaderExtensionIds mid. */
                mid: number;
                /** RtpHeaderExtensionIds rtpStreamId. */
                rtpStreamId: number;
                /** RtpHeaderExtensionIds repairedRtpStreamId. */
                repairedRtpStreamId: number;
                /** RtpHeaderExtensionIds absoluteSendTime. */
                absoluteSendTime: number;
                /** RtpHeaderExtensionIds transportWideCongestionControl_01. */
                transportWideCongestionControl_01: number;
                /** RtpHeaderExtensionIds videoOrientation. */
                videoOrientation: number;
                /** RtpHeaderExtensionIds timeOffset. */
                timeOffset: number;
                /**
                 * Encodes the specified RtpHeaderExtensionIds message. Does not implicitly {@link group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds.verify|verify} messages.
                 * @param message RtpHeaderExtensionIds message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.SfuHttpResponse.Join.RtpHeaderExtensionIdsEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a RtpHeaderExtensionIds message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds & group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds.$Shape} RtpHeaderExtensionIds
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds & group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds.$Shape;
            }
            namespace RtpHeaderExtensionIds {
                /** Properties of a RtpHeaderExtensionIds. */
                interface $Properties {
                    /** RtpHeaderExtensionIds mid */
                    mid?: (number | null);
                    /** RtpHeaderExtensionIds rtpStreamId */
                    rtpStreamId?: (number | null);
                    /** RtpHeaderExtensionIds repairedRtpStreamId */
                    repairedRtpStreamId?: (number | null);
                    /** RtpHeaderExtensionIds absoluteSendTime */
                    absoluteSendTime?: (number | null);
                    /** RtpHeaderExtensionIds transportWideCongestionControl_01 */
                    transportWideCongestionControl_01?: (number | null);
                    /** RtpHeaderExtensionIds videoOrientation */
                    videoOrientation?: (number | null);
                    /** RtpHeaderExtensionIds timeOffset */
                    timeOffset?: (number | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a RtpHeaderExtensionIds. */
                type $Shape = group_call.SfuHttpResponse.Join.RtpHeaderExtensionIds.$Properties;
            }
        }
    }
    /**
     * Properties of a SfuToParticipant.
     * @deprecated Use group_call.SfuToParticipant.$Properties instead.
     */
    interface ISfuToParticipant extends group_call.SfuToParticipant.$Properties {
    }
    type SfuToParticipantEncodable = types.WeakOpaque<ISfuToParticipant, {
        readonly SfuToParticipantEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a SfuToParticipant. */
    class SfuToParticipant {
        /**
         * Constructs a new SfuToParticipant.
         * @param [properties] Properties to set
         */
        constructor(properties?: group_call.SfuToParticipant.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified SfuToParticipant message. Does not implicitly {@link group_call.SfuToParticipant.verify|verify} messages.
         * @param message SfuToParticipant message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: group_call.SfuToParticipantEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a SfuToParticipant message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {group_call.SfuToParticipant & group_call.SfuToParticipant.$Shape} SfuToParticipant
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuToParticipant & group_call.SfuToParticipant.$Shape;
    }
    namespace SfuToParticipant {
        /** Properties of a SfuToParticipant. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a SfuToParticipant. */
        type $Shape = group_call.SfuToParticipant.$Properties;
        /**
         * Properties of an Envelope.
         * @deprecated Use group_call.SfuToParticipant.Envelope.$Properties instead.
         */
        interface IEnvelope extends group_call.SfuToParticipant.Envelope.$Properties {
        }
        type EnvelopeEncodable = types.WeakOpaque<IEnvelope, {
            readonly EnvelopeEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Envelope. */
        class Envelope {
            /**
             * Constructs a new Envelope.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuToParticipant.Envelope.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Envelope padding. */
            padding: Uint8Array;
            /** Envelope relay. */
            relay?: (group_call.ParticipantToParticipant.OuterEnvelope | null);
            /** Envelope hello. */
            hello?: (group_call.SfuToParticipant.Hello | null);
            /** Envelope timestampResponse. */
            timestampResponse?: (group_call.SfuToParticipant.Timestamp | null);
            /** Envelope participantJoined. */
            participantJoined?: (group_call.SfuToParticipant.ParticipantJoined | null);
            /** Envelope participantLeft. */
            participantLeft?: (group_call.SfuToParticipant.ParticipantLeft | null);
            /** Envelope content. */
            content?: ("relay" | "hello" | "timestampResponse" | "participantJoined" | "participantLeft");
            /**
             * Encodes the specified Envelope message. Does not implicitly {@link group_call.SfuToParticipant.Envelope.verify|verify} messages.
             * @param message Envelope message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuToParticipant.EnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Envelope message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuToParticipant.Envelope & group_call.SfuToParticipant.Envelope.$Shape} Envelope
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuToParticipant.Envelope & group_call.SfuToParticipant.Envelope.$Shape;
        }
        namespace Envelope {
            /** Properties of an Envelope. */
            interface $Properties {
                /** Envelope padding */
                padding?: (Uint8Array | null);
                /** Envelope relay */
                relay?: (group_call.ParticipantToParticipant.OuterEnvelope | null);
                /** Envelope hello */
                hello?: (group_call.SfuToParticipant.Hello | null);
                /** Envelope timestampResponse */
                timestampResponse?: (group_call.SfuToParticipant.Timestamp | null);
                /** Envelope participantJoined */
                participantJoined?: (group_call.SfuToParticipant.ParticipantJoined | null);
                /** Envelope participantLeft */
                participantLeft?: (group_call.SfuToParticipant.ParticipantLeft | null);
                /** Envelope content */
                content?: ("relay" | "hello" | "timestampResponse" | "participantJoined" | "participantLeft");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of an Envelope. */
            type $Shape = {
                padding?: Uint8Array | null;
                relay?: group_call.ParticipantToParticipant.OuterEnvelope.$Shape | null;
                hello?: group_call.SfuToParticipant.Hello.$Shape | null;
                timestampResponse?: group_call.SfuToParticipant.Timestamp.$Shape | null;
                participantJoined?: group_call.SfuToParticipant.ParticipantJoined.$Shape | null;
                participantLeft?: group_call.SfuToParticipant.ParticipantLeft.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                content?: undefined;
                relay?: null;
                hello?: null;
                timestampResponse?: null;
                participantJoined?: null;
                participantLeft?: null;
            } | {
                content?: "relay";
                relay: group_call.ParticipantToParticipant.OuterEnvelope.$Shape;
                hello?: null;
                timestampResponse?: null;
                participantJoined?: null;
                participantLeft?: null;
            } | {
                content?: "hello";
                relay?: null;
                hello: group_call.SfuToParticipant.Hello.$Shape;
                timestampResponse?: null;
                participantJoined?: null;
                participantLeft?: null;
            } | {
                content?: "timestampResponse";
                relay?: null;
                hello?: null;
                timestampResponse: group_call.SfuToParticipant.Timestamp.$Shape;
                participantJoined?: null;
                participantLeft?: null;
            } | {
                content?: "participantJoined";
                relay?: null;
                hello?: null;
                timestampResponse?: null;
                participantJoined: group_call.SfuToParticipant.ParticipantJoined.$Shape;
                participantLeft?: null;
            } | {
                content?: "participantLeft";
                relay?: null;
                hello?: null;
                timestampResponse?: null;
                participantJoined?: null;
                participantLeft: group_call.SfuToParticipant.ParticipantLeft.$Shape;
            }));
        }
        /**
         * Properties of a Hello.
         * @deprecated Use group_call.SfuToParticipant.Hello.$Properties instead.
         */
        interface IHello extends group_call.SfuToParticipant.Hello.$Properties {
        }
        type HelloEncodable = types.WeakOpaque<IHello, {
            readonly HelloEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Hello. */
        class Hello {
            /**
             * Constructs a new Hello.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuToParticipant.Hello.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Hello deprecatedParticipantIds. */
            deprecatedParticipantIds: readonly number[];
            /** Hello participants. */
            participants: {
                [k: string]: group_call.SfuToParticipant.Hello.Participant;
            };
            /**
             * Encodes the specified Hello message. Does not implicitly {@link group_call.SfuToParticipant.Hello.verify|verify} messages.
             * @param message Hello message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuToParticipant.HelloEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Hello message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuToParticipant.Hello & group_call.SfuToParticipant.Hello.$Shape} Hello
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuToParticipant.Hello & group_call.SfuToParticipant.Hello.$Shape;
        }
        namespace Hello {
            /** Properties of a Hello. */
            interface $Properties {
                /** Hello deprecatedParticipantIds */
                deprecatedParticipantIds?: (readonly number[] | null);
                /** Hello participants */
                participants?: ({
                    [k: string]: group_call.SfuToParticipant.Hello.Participant;
                } | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Hello. */
            type $Shape = group_call.SfuToParticipant.Hello.$Properties;
            /**
             * Properties of a Participant.
             * @deprecated Use group_call.SfuToParticipant.Hello.Participant.$Properties instead.
             */
            interface IParticipant extends group_call.SfuToParticipant.Hello.Participant.$Properties {
            }
            type ParticipantEncodable = types.WeakOpaque<IParticipant, {
                readonly ParticipantEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Participant. */
            class Participant {
                /**
                 * Constructs a new Participant.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.SfuToParticipant.Hello.Participant.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Participant participantUid. */
                participantUid: Uint8Array;
                /**
                 * Encodes the specified Participant message. Does not implicitly {@link group_call.SfuToParticipant.Hello.Participant.verify|verify} messages.
                 * @param message Participant message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.SfuToParticipant.Hello.ParticipantEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Participant message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.SfuToParticipant.Hello.Participant & group_call.SfuToParticipant.Hello.Participant.$Shape} Participant
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuToParticipant.Hello.Participant & group_call.SfuToParticipant.Hello.Participant.$Shape;
            }
            namespace Participant {
                /** Properties of a Participant. */
                interface $Properties {
                    /** Participant participantUid */
                    participantUid?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Participant. */
                type $Shape = group_call.SfuToParticipant.Hello.Participant.$Properties;
            }
        }
        /**
         * Properties of a ParticipantJoined.
         * @deprecated Use group_call.SfuToParticipant.ParticipantJoined.$Properties instead.
         */
        interface IParticipantJoined extends group_call.SfuToParticipant.ParticipantJoined.$Properties {
        }
        type ParticipantJoinedEncodable = types.WeakOpaque<IParticipantJoined, {
            readonly ParticipantJoinedEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a ParticipantJoined. */
        class ParticipantJoined {
            /**
             * Constructs a new ParticipantJoined.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuToParticipant.ParticipantJoined.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** ParticipantJoined participantId. */
            participantId: number;
            /** ParticipantJoined participantUid. */
            participantUid: Uint8Array;
            /**
             * Encodes the specified ParticipantJoined message. Does not implicitly {@link group_call.SfuToParticipant.ParticipantJoined.verify|verify} messages.
             * @param message ParticipantJoined message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuToParticipant.ParticipantJoinedEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a ParticipantJoined message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuToParticipant.ParticipantJoined & group_call.SfuToParticipant.ParticipantJoined.$Shape} ParticipantJoined
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuToParticipant.ParticipantJoined & group_call.SfuToParticipant.ParticipantJoined.$Shape;
        }
        namespace ParticipantJoined {
            /** Properties of a ParticipantJoined. */
            interface $Properties {
                /** ParticipantJoined participantId */
                participantId?: (number | null);
                /** ParticipantJoined participantUid */
                participantUid?: (Uint8Array | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a ParticipantJoined. */
            type $Shape = group_call.SfuToParticipant.ParticipantJoined.$Properties;
        }
        /**
         * Properties of a ParticipantLeft.
         * @deprecated Use group_call.SfuToParticipant.ParticipantLeft.$Properties instead.
         */
        interface IParticipantLeft extends group_call.SfuToParticipant.ParticipantLeft.$Properties {
        }
        type ParticipantLeftEncodable = types.WeakOpaque<IParticipantLeft, {
            readonly ParticipantLeftEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a ParticipantLeft. */
        class ParticipantLeft {
            /**
             * Constructs a new ParticipantLeft.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuToParticipant.ParticipantLeft.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** ParticipantLeft participantId. */
            participantId: number;
            /**
             * Encodes the specified ParticipantLeft message. Does not implicitly {@link group_call.SfuToParticipant.ParticipantLeft.verify|verify} messages.
             * @param message ParticipantLeft message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuToParticipant.ParticipantLeftEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a ParticipantLeft message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuToParticipant.ParticipantLeft & group_call.SfuToParticipant.ParticipantLeft.$Shape} ParticipantLeft
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuToParticipant.ParticipantLeft & group_call.SfuToParticipant.ParticipantLeft.$Shape;
        }
        namespace ParticipantLeft {
            /** Properties of a ParticipantLeft. */
            interface $Properties {
                /** ParticipantLeft participantId */
                participantId?: (number | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a ParticipantLeft. */
            type $Shape = group_call.SfuToParticipant.ParticipantLeft.$Properties;
        }
        /**
         * Properties of a Timestamp.
         * @deprecated Use group_call.SfuToParticipant.Timestamp.$Properties instead.
         */
        interface ITimestamp extends group_call.SfuToParticipant.Timestamp.$Properties {
        }
        type TimestampEncodable = types.WeakOpaque<ITimestamp, {
            readonly TimestampEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Timestamp. */
        class Timestamp {
            /**
             * Constructs a new Timestamp.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.SfuToParticipant.Timestamp.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Timestamp ms. */
            ms: Long;
            /**
             * Encodes the specified Timestamp message. Does not implicitly {@link group_call.SfuToParticipant.Timestamp.verify|verify} messages.
             * @param message Timestamp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.SfuToParticipant.TimestampEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Timestamp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.SfuToParticipant.Timestamp & group_call.SfuToParticipant.Timestamp.$Shape} Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.SfuToParticipant.Timestamp & group_call.SfuToParticipant.Timestamp.$Shape;
        }
        namespace Timestamp {
            /** Properties of a Timestamp. */
            interface $Properties {
                /** Timestamp ms */
                ms?: (Long | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Timestamp. */
            type $Shape = group_call.SfuToParticipant.Timestamp.$Properties;
        }
    }
    /**
     * Properties of a ParticipantToSfu.
     * @deprecated Use group_call.ParticipantToSfu.$Properties instead.
     */
    interface IParticipantToSfu extends group_call.ParticipantToSfu.$Properties {
    }
    type ParticipantToSfuEncodable = types.WeakOpaque<IParticipantToSfu, {
        readonly ParticipantToSfuEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ParticipantToSfu. */
    class ParticipantToSfu {
        /**
         * Constructs a new ParticipantToSfu.
         * @param [properties] Properties to set
         */
        constructor(properties?: group_call.ParticipantToSfu.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified ParticipantToSfu message. Does not implicitly {@link group_call.ParticipantToSfu.verify|verify} messages.
         * @param message ParticipantToSfu message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: group_call.ParticipantToSfuEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ParticipantToSfu message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {group_call.ParticipantToSfu & group_call.ParticipantToSfu.$Shape} ParticipantToSfu
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu & group_call.ParticipantToSfu.$Shape;
    }
    namespace ParticipantToSfu {
        /** Properties of a ParticipantToSfu. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ParticipantToSfu. */
        type $Shape = group_call.ParticipantToSfu.$Properties;
        /**
         * Properties of an Envelope.
         * @deprecated Use group_call.ParticipantToSfu.Envelope.$Properties instead.
         */
        interface IEnvelope extends group_call.ParticipantToSfu.Envelope.$Properties {
        }
        type EnvelopeEncodable = types.WeakOpaque<IEnvelope, {
            readonly EnvelopeEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Envelope. */
        class Envelope {
            /**
             * Constructs a new Envelope.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToSfu.Envelope.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Envelope padding. */
            padding: Uint8Array;
            /** Envelope relay. */
            relay?: (group_call.ParticipantToParticipant.OuterEnvelope | null);
            /** Envelope updateCallState. */
            updateCallState?: (group_call.ParticipantToSfu.UpdateCallState | null);
            /** Envelope requestTimestamp. */
            requestTimestamp?: (group_call.ParticipantToSfu.RequestTimestamp | null);
            /** Envelope requestParticipantMicrophone. */
            requestParticipantMicrophone?: (group_call.ParticipantToSfu.ParticipantMicrophone | null);
            /** Envelope requestParticipantCamera. */
            requestParticipantCamera?: (group_call.ParticipantToSfu.ParticipantCamera | null);
            /** Envelope requestParticipantScreen. */
            requestParticipantScreen?: (group_call.ParticipantToSfu.ParticipantScreen | null);
            /** Envelope content. */
            content?: ("relay" | "updateCallState" | "requestTimestamp" | "requestParticipantMicrophone" | "requestParticipantCamera" | "requestParticipantScreen");
            /**
             * Encodes the specified Envelope message. Does not implicitly {@link group_call.ParticipantToSfu.Envelope.verify|verify} messages.
             * @param message Envelope message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToSfu.EnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Envelope message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToSfu.Envelope & group_call.ParticipantToSfu.Envelope.$Shape} Envelope
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.Envelope & group_call.ParticipantToSfu.Envelope.$Shape;
        }
        namespace Envelope {
            /** Properties of an Envelope. */
            interface $Properties {
                /** Envelope padding */
                padding?: (Uint8Array | null);
                /** Envelope relay */
                relay?: (group_call.ParticipantToParticipant.OuterEnvelope | null);
                /** Envelope updateCallState */
                updateCallState?: (group_call.ParticipantToSfu.UpdateCallState | null);
                /** Envelope requestTimestamp */
                requestTimestamp?: (group_call.ParticipantToSfu.RequestTimestamp | null);
                /** Envelope requestParticipantMicrophone */
                requestParticipantMicrophone?: (group_call.ParticipantToSfu.ParticipantMicrophone | null);
                /** Envelope requestParticipantCamera */
                requestParticipantCamera?: (group_call.ParticipantToSfu.ParticipantCamera | null);
                /** Envelope requestParticipantScreen */
                requestParticipantScreen?: (group_call.ParticipantToSfu.ParticipantScreen | null);
                /** Envelope content */
                content?: ("relay" | "updateCallState" | "requestTimestamp" | "requestParticipantMicrophone" | "requestParticipantCamera" | "requestParticipantScreen");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of an Envelope. */
            type $Shape = {
                padding?: Uint8Array | null;
                relay?: group_call.ParticipantToParticipant.OuterEnvelope.$Shape | null;
                updateCallState?: group_call.ParticipantToSfu.UpdateCallState.$Shape | null;
                requestTimestamp?: group_call.ParticipantToSfu.RequestTimestamp.$Shape | null;
                requestParticipantMicrophone?: group_call.ParticipantToSfu.ParticipantMicrophone.$Shape | null;
                requestParticipantCamera?: group_call.ParticipantToSfu.ParticipantCamera.$Shape | null;
                requestParticipantScreen?: group_call.ParticipantToSfu.ParticipantScreen.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                content?: undefined;
                relay?: null;
                updateCallState?: null;
                requestTimestamp?: null;
                requestParticipantMicrophone?: null;
                requestParticipantCamera?: null;
                requestParticipantScreen?: null;
            } | {
                content?: "relay";
                relay: group_call.ParticipantToParticipant.OuterEnvelope.$Shape;
                updateCallState?: null;
                requestTimestamp?: null;
                requestParticipantMicrophone?: null;
                requestParticipantCamera?: null;
                requestParticipantScreen?: null;
            } | {
                content?: "updateCallState";
                relay?: null;
                updateCallState: group_call.ParticipantToSfu.UpdateCallState.$Shape;
                requestTimestamp?: null;
                requestParticipantMicrophone?: null;
                requestParticipantCamera?: null;
                requestParticipantScreen?: null;
            } | {
                content?: "requestTimestamp";
                relay?: null;
                updateCallState?: null;
                requestTimestamp: group_call.ParticipantToSfu.RequestTimestamp.$Shape;
                requestParticipantMicrophone?: null;
                requestParticipantCamera?: null;
                requestParticipantScreen?: null;
            } | {
                content?: "requestParticipantMicrophone";
                relay?: null;
                updateCallState?: null;
                requestTimestamp?: null;
                requestParticipantMicrophone: group_call.ParticipantToSfu.ParticipantMicrophone.$Shape;
                requestParticipantCamera?: null;
                requestParticipantScreen?: null;
            } | {
                content?: "requestParticipantCamera";
                relay?: null;
                updateCallState?: null;
                requestTimestamp?: null;
                requestParticipantMicrophone?: null;
                requestParticipantCamera: group_call.ParticipantToSfu.ParticipantCamera.$Shape;
                requestParticipantScreen?: null;
            } | {
                content?: "requestParticipantScreen";
                relay?: null;
                updateCallState?: null;
                requestTimestamp?: null;
                requestParticipantMicrophone?: null;
                requestParticipantCamera?: null;
                requestParticipantScreen: group_call.ParticipantToSfu.ParticipantScreen.$Shape;
            }));
        }
        /**
         * Properties of a RequestTimestamp.
         * @deprecated Use group_call.ParticipantToSfu.RequestTimestamp.$Properties instead.
         */
        interface IRequestTimestamp extends group_call.ParticipantToSfu.RequestTimestamp.$Properties {
        }
        type RequestTimestampEncodable = types.WeakOpaque<IRequestTimestamp, {
            readonly RequestTimestampEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a RequestTimestamp. */
        class RequestTimestamp {
            /**
             * Constructs a new RequestTimestamp.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToSfu.RequestTimestamp.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /**
             * Encodes the specified RequestTimestamp message. Does not implicitly {@link group_call.ParticipantToSfu.RequestTimestamp.verify|verify} messages.
             * @param message RequestTimestamp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToSfu.RequestTimestampEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a RequestTimestamp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToSfu.RequestTimestamp & group_call.ParticipantToSfu.RequestTimestamp.$Shape} RequestTimestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.RequestTimestamp & group_call.ParticipantToSfu.RequestTimestamp.$Shape;
        }
        namespace RequestTimestamp {
            /** Properties of a RequestTimestamp. */
            interface $Properties {
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a RequestTimestamp. */
            type $Shape = group_call.ParticipantToSfu.RequestTimestamp.$Properties;
        }
        /**
         * Properties of an UpdateCallState.
         * @deprecated Use group_call.ParticipantToSfu.UpdateCallState.$Properties instead.
         */
        interface IUpdateCallState extends group_call.ParticipantToSfu.UpdateCallState.$Properties {
        }
        type UpdateCallStateEncodable = types.WeakOpaque<IUpdateCallState, {
            readonly UpdateCallStateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an UpdateCallState. */
        class UpdateCallState {
            /**
             * Constructs a new UpdateCallState.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToSfu.UpdateCallState.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** UpdateCallState encryptedCallState. */
            encryptedCallState: Uint8Array;
            /**
             * Encodes the specified UpdateCallState message. Does not implicitly {@link group_call.ParticipantToSfu.UpdateCallState.verify|verify} messages.
             * @param message UpdateCallState message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToSfu.UpdateCallStateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an UpdateCallState message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToSfu.UpdateCallState & group_call.ParticipantToSfu.UpdateCallState.$Shape} UpdateCallState
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.UpdateCallState & group_call.ParticipantToSfu.UpdateCallState.$Shape;
        }
        namespace UpdateCallState {
            /** Properties of an UpdateCallState. */
            interface $Properties {
                /** UpdateCallState encryptedCallState */
                encryptedCallState?: (Uint8Array | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an UpdateCallState. */
            type $Shape = group_call.ParticipantToSfu.UpdateCallState.$Properties;
        }
        /**
         * Properties of a ParticipantMicrophone.
         * @deprecated Use group_call.ParticipantToSfu.ParticipantMicrophone.$Properties instead.
         */
        interface IParticipantMicrophone extends group_call.ParticipantToSfu.ParticipantMicrophone.$Properties {
        }
        type ParticipantMicrophoneEncodable = types.WeakOpaque<IParticipantMicrophone, {
            readonly ParticipantMicrophoneEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a ParticipantMicrophone. */
        class ParticipantMicrophone {
            /**
             * Constructs a new ParticipantMicrophone.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToSfu.ParticipantMicrophone.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** ParticipantMicrophone participantId. */
            participantId: number;
            /** ParticipantMicrophone subscribe. */
            subscribe?: (group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe | null);
            /** ParticipantMicrophone unsubscribe. */
            unsubscribe?: (group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe | null);
            /** ParticipantMicrophone action. */
            action?: ("subscribe" | "unsubscribe");
            /**
             * Encodes the specified ParticipantMicrophone message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantMicrophone.verify|verify} messages.
             * @param message ParticipantMicrophone message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToSfu.ParticipantMicrophoneEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a ParticipantMicrophone message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToSfu.ParticipantMicrophone & group_call.ParticipantToSfu.ParticipantMicrophone.$Shape} ParticipantMicrophone
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantMicrophone & group_call.ParticipantToSfu.ParticipantMicrophone.$Shape;
        }
        namespace ParticipantMicrophone {
            /** Properties of a ParticipantMicrophone. */
            interface $Properties {
                /** ParticipantMicrophone participantId */
                participantId?: (number | null);
                /** ParticipantMicrophone subscribe */
                subscribe?: (group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe | null);
                /** ParticipantMicrophone unsubscribe */
                unsubscribe?: (group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe | null);
                /** ParticipantMicrophone action */
                action?: ("subscribe" | "unsubscribe");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a ParticipantMicrophone. */
            type $Shape = {
                participantId?: number | null;
                subscribe?: group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.$Shape | null;
                unsubscribe?: group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                action?: undefined;
                subscribe?: null;
                unsubscribe?: null;
            } | {
                action?: "subscribe";
                subscribe: group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.$Shape;
                unsubscribe?: null;
            } | {
                action?: "unsubscribe";
                subscribe?: null;
                unsubscribe: group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.$Shape;
            }));
            /**
             * Properties of a Subscribe.
             * @deprecated Use group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.$Properties instead.
             */
            interface ISubscribe extends group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.$Properties {
            }
            type SubscribeEncodable = types.WeakOpaque<ISubscribe, {
                readonly SubscribeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Subscribe. */
            class Subscribe {
                /**
                 * Constructs a new Subscribe.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /**
                 * Encodes the specified Subscribe message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.verify|verify} messages.
                 * @param message Subscribe message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToSfu.ParticipantMicrophone.SubscribeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Subscribe message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe & group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.$Shape} Subscribe
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe & group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.$Shape;
            }
            namespace Subscribe {
                /** Properties of a Subscribe. */
                interface $Properties {
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Subscribe. */
                type $Shape = group_call.ParticipantToSfu.ParticipantMicrophone.Subscribe.$Properties;
            }
            /**
             * Properties of an Unsubscribe.
             * @deprecated Use group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.$Properties instead.
             */
            interface IUnsubscribe extends group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.$Properties {
            }
            type UnsubscribeEncodable = types.WeakOpaque<IUnsubscribe, {
                readonly UnsubscribeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Unsubscribe. */
            class Unsubscribe {
                /**
                 * Constructs a new Unsubscribe.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /**
                 * Encodes the specified Unsubscribe message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.verify|verify} messages.
                 * @param message Unsubscribe message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToSfu.ParticipantMicrophone.UnsubscribeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Unsubscribe message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe & group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.$Shape} Unsubscribe
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe & group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.$Shape;
            }
            namespace Unsubscribe {
                /** Properties of an Unsubscribe. */
                interface $Properties {
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Unsubscribe. */
                type $Shape = group_call.ParticipantToSfu.ParticipantMicrophone.Unsubscribe.$Properties;
            }
        }
        /**
         * Properties of a ParticipantCamera.
         * @deprecated Use group_call.ParticipantToSfu.ParticipantCamera.$Properties instead.
         */
        interface IParticipantCamera extends group_call.ParticipantToSfu.ParticipantCamera.$Properties {
        }
        type ParticipantCameraEncodable = types.WeakOpaque<IParticipantCamera, {
            readonly ParticipantCameraEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a ParticipantCamera. */
        class ParticipantCamera {
            /**
             * Constructs a new ParticipantCamera.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToSfu.ParticipantCamera.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** ParticipantCamera participantId. */
            participantId: number;
            /** ParticipantCamera subscribe. */
            subscribe?: (group_call.ParticipantToSfu.ParticipantCamera.Subscribe | null);
            /** ParticipantCamera unsubscribe. */
            unsubscribe?: (group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe | null);
            /** ParticipantCamera action. */
            action?: ("subscribe" | "unsubscribe");
            /**
             * Encodes the specified ParticipantCamera message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantCamera.verify|verify} messages.
             * @param message ParticipantCamera message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToSfu.ParticipantCameraEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a ParticipantCamera message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToSfu.ParticipantCamera & group_call.ParticipantToSfu.ParticipantCamera.$Shape} ParticipantCamera
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantCamera & group_call.ParticipantToSfu.ParticipantCamera.$Shape;
        }
        namespace ParticipantCamera {
            /** Properties of a ParticipantCamera. */
            interface $Properties {
                /** ParticipantCamera participantId */
                participantId?: (number | null);
                /** ParticipantCamera subscribe */
                subscribe?: (group_call.ParticipantToSfu.ParticipantCamera.Subscribe | null);
                /** ParticipantCamera unsubscribe */
                unsubscribe?: (group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe | null);
                /** ParticipantCamera action */
                action?: ("subscribe" | "unsubscribe");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a ParticipantCamera. */
            type $Shape = {
                participantId?: number | null;
                subscribe?: group_call.ParticipantToSfu.ParticipantCamera.Subscribe.$Shape | null;
                unsubscribe?: group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                action?: undefined;
                subscribe?: null;
                unsubscribe?: null;
            } | {
                action?: "subscribe";
                subscribe: group_call.ParticipantToSfu.ParticipantCamera.Subscribe.$Shape;
                unsubscribe?: null;
            } | {
                action?: "unsubscribe";
                subscribe?: null;
                unsubscribe: group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.$Shape;
            }));
            /**
             * Properties of a Subscribe.
             * @deprecated Use group_call.ParticipantToSfu.ParticipantCamera.Subscribe.$Properties instead.
             */
            interface ISubscribe extends group_call.ParticipantToSfu.ParticipantCamera.Subscribe.$Properties {
            }
            type SubscribeEncodable = types.WeakOpaque<ISubscribe, {
                readonly SubscribeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Subscribe. */
            class Subscribe {
                /**
                 * Constructs a new Subscribe.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToSfu.ParticipantCamera.Subscribe.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Subscribe desiredResolution. */
                desiredResolution?: (common.Resolution | null);
                /** Subscribe desiredFps. */
                desiredFps: number;
                /**
                 * Encodes the specified Subscribe message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantCamera.Subscribe.verify|verify} messages.
                 * @param message Subscribe message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToSfu.ParticipantCamera.SubscribeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Subscribe message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToSfu.ParticipantCamera.Subscribe & group_call.ParticipantToSfu.ParticipantCamera.Subscribe.$Shape} Subscribe
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantCamera.Subscribe & group_call.ParticipantToSfu.ParticipantCamera.Subscribe.$Shape;
            }
            namespace Subscribe {
                /** Properties of a Subscribe. */
                interface $Properties {
                    /** Subscribe desiredResolution */
                    desiredResolution?: (common.Resolution | null);
                    /** Subscribe desiredFps */
                    desiredFps?: (number | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Subscribe. */
                type $Shape = group_call.ParticipantToSfu.ParticipantCamera.Subscribe.$Properties;
            }
            /**
             * Properties of an Unsubscribe.
             * @deprecated Use group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.$Properties instead.
             */
            interface IUnsubscribe extends group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.$Properties {
            }
            type UnsubscribeEncodable = types.WeakOpaque<IUnsubscribe, {
                readonly UnsubscribeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Unsubscribe. */
            class Unsubscribe {
                /**
                 * Constructs a new Unsubscribe.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /**
                 * Encodes the specified Unsubscribe message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.verify|verify} messages.
                 * @param message Unsubscribe message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToSfu.ParticipantCamera.UnsubscribeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Unsubscribe message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe & group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.$Shape} Unsubscribe
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe & group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.$Shape;
            }
            namespace Unsubscribe {
                /** Properties of an Unsubscribe. */
                interface $Properties {
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Unsubscribe. */
                type $Shape = group_call.ParticipantToSfu.ParticipantCamera.Unsubscribe.$Properties;
            }
        }
        /**
         * Properties of a ParticipantScreen.
         * @deprecated Use group_call.ParticipantToSfu.ParticipantScreen.$Properties instead.
         */
        interface IParticipantScreen extends group_call.ParticipantToSfu.ParticipantScreen.$Properties {
        }
        type ParticipantScreenEncodable = types.WeakOpaque<IParticipantScreen, {
            readonly ParticipantScreenEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a ParticipantScreen. */
        class ParticipantScreen {
            /**
             * Constructs a new ParticipantScreen.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToSfu.ParticipantScreen.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** ParticipantScreen participantId. */
            participantId: number;
            /** ParticipantScreen subscribe. */
            subscribe?: (group_call.ParticipantToSfu.ParticipantScreen.Subscribe | null);
            /** ParticipantScreen unsubscribe. */
            unsubscribe?: (group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe | null);
            /** ParticipantScreen action. */
            action?: ("subscribe" | "unsubscribe");
            /**
             * Encodes the specified ParticipantScreen message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantScreen.verify|verify} messages.
             * @param message ParticipantScreen message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToSfu.ParticipantScreenEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a ParticipantScreen message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToSfu.ParticipantScreen & group_call.ParticipantToSfu.ParticipantScreen.$Shape} ParticipantScreen
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantScreen & group_call.ParticipantToSfu.ParticipantScreen.$Shape;
        }
        namespace ParticipantScreen {
            /** Properties of a ParticipantScreen. */
            interface $Properties {
                /** ParticipantScreen participantId */
                participantId?: (number | null);
                /** ParticipantScreen subscribe */
                subscribe?: (group_call.ParticipantToSfu.ParticipantScreen.Subscribe | null);
                /** ParticipantScreen unsubscribe */
                unsubscribe?: (group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe | null);
                /** ParticipantScreen action */
                action?: ("subscribe" | "unsubscribe");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a ParticipantScreen. */
            type $Shape = {
                participantId?: number | null;
                subscribe?: group_call.ParticipantToSfu.ParticipantScreen.Subscribe.$Shape | null;
                unsubscribe?: group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                action?: undefined;
                subscribe?: null;
                unsubscribe?: null;
            } | {
                action?: "subscribe";
                subscribe: group_call.ParticipantToSfu.ParticipantScreen.Subscribe.$Shape;
                unsubscribe?: null;
            } | {
                action?: "unsubscribe";
                subscribe?: null;
                unsubscribe: group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.$Shape;
            }));
            /**
             * Properties of a Subscribe.
             * @deprecated Use group_call.ParticipantToSfu.ParticipantScreen.Subscribe.$Properties instead.
             */
            interface ISubscribe extends group_call.ParticipantToSfu.ParticipantScreen.Subscribe.$Properties {
            }
            type SubscribeEncodable = types.WeakOpaque<ISubscribe, {
                readonly SubscribeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Subscribe. */
            class Subscribe {
                /**
                 * Constructs a new Subscribe.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToSfu.ParticipantScreen.Subscribe.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Subscribe desiredResolution. */
                desiredResolution?: (common.Resolution | null);
                /** Subscribe desiredFps. */
                desiredFps: number;
                /**
                 * Encodes the specified Subscribe message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantScreen.Subscribe.verify|verify} messages.
                 * @param message Subscribe message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToSfu.ParticipantScreen.SubscribeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Subscribe message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToSfu.ParticipantScreen.Subscribe & group_call.ParticipantToSfu.ParticipantScreen.Subscribe.$Shape} Subscribe
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantScreen.Subscribe & group_call.ParticipantToSfu.ParticipantScreen.Subscribe.$Shape;
            }
            namespace Subscribe {
                /** Properties of a Subscribe. */
                interface $Properties {
                    /** Subscribe desiredResolution */
                    desiredResolution?: (common.Resolution | null);
                    /** Subscribe desiredFps */
                    desiredFps?: (number | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Subscribe. */
                type $Shape = group_call.ParticipantToSfu.ParticipantScreen.Subscribe.$Properties;
            }
            /**
             * Properties of an Unsubscribe.
             * @deprecated Use group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.$Properties instead.
             */
            interface IUnsubscribe extends group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.$Properties {
            }
            type UnsubscribeEncodable = types.WeakOpaque<IUnsubscribe, {
                readonly UnsubscribeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Unsubscribe. */
            class Unsubscribe {
                /**
                 * Constructs a new Unsubscribe.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /**
                 * Encodes the specified Unsubscribe message. Does not implicitly {@link group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.verify|verify} messages.
                 * @param message Unsubscribe message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToSfu.ParticipantScreen.UnsubscribeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Unsubscribe message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe & group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.$Shape} Unsubscribe
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe & group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.$Shape;
            }
            namespace Unsubscribe {
                /** Properties of an Unsubscribe. */
                interface $Properties {
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Unsubscribe. */
                type $Shape = group_call.ParticipantToSfu.ParticipantScreen.Unsubscribe.$Properties;
            }
        }
    }
    /**
     * Properties of a ParticipantToParticipant.
     * @deprecated Use group_call.ParticipantToParticipant.$Properties instead.
     */
    interface IParticipantToParticipant extends group_call.ParticipantToParticipant.$Properties {
    }
    type ParticipantToParticipantEncodable = types.WeakOpaque<IParticipantToParticipant, {
        readonly ParticipantToParticipantEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ParticipantToParticipant. */
    class ParticipantToParticipant {
        /**
         * Constructs a new ParticipantToParticipant.
         * @param [properties] Properties to set
         */
        constructor(properties?: group_call.ParticipantToParticipant.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified ParticipantToParticipant message. Does not implicitly {@link group_call.ParticipantToParticipant.verify|verify} messages.
         * @param message ParticipantToParticipant message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: group_call.ParticipantToParticipantEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ParticipantToParticipant message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {group_call.ParticipantToParticipant & group_call.ParticipantToParticipant.$Shape} ParticipantToParticipant
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant & group_call.ParticipantToParticipant.$Shape;
    }
    namespace ParticipantToParticipant {
        /** Properties of a ParticipantToParticipant. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ParticipantToParticipant. */
        type $Shape = group_call.ParticipantToParticipant.$Properties;
        /** SignatureContext enum. */
        enum SignatureContext {
            /** RESERVED value */
            RESERVED = 0,
            /** JOIN_APPROVAL value */
            JOIN_APPROVAL = 1,
            /** POST_AUTH_MESSAGE value */
            POST_AUTH_MESSAGE = 2
        }
        /**
         * Properties of an OuterEnvelope.
         * @deprecated Use group_call.ParticipantToParticipant.OuterEnvelope.$Properties instead.
         */
        interface IOuterEnvelope extends group_call.ParticipantToParticipant.OuterEnvelope.$Properties {
        }
        type OuterEnvelopeEncodable = types.WeakOpaque<IOuterEnvelope, {
            readonly OuterEnvelopeEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an OuterEnvelope. */
        class OuterEnvelope {
            /**
             * Constructs a new OuterEnvelope.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToParticipant.OuterEnvelope.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** OuterEnvelope sender. */
            sender: number;
            /** OuterEnvelope receiver. */
            receiver: number;
            /** OuterEnvelope encryptedData. */
            encryptedData: Uint8Array;
            /**
             * Encodes the specified OuterEnvelope message. Does not implicitly {@link group_call.ParticipantToParticipant.OuterEnvelope.verify|verify} messages.
             * @param message OuterEnvelope message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToParticipant.OuterEnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an OuterEnvelope message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToParticipant.OuterEnvelope & group_call.ParticipantToParticipant.OuterEnvelope.$Shape} OuterEnvelope
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.OuterEnvelope & group_call.ParticipantToParticipant.OuterEnvelope.$Shape;
        }
        namespace OuterEnvelope {
            /** Properties of an OuterEnvelope. */
            interface $Properties {
                /** OuterEnvelope sender */
                sender?: (number | null);
                /** OuterEnvelope receiver */
                receiver?: (number | null);
                /** OuterEnvelope encryptedData */
                encryptedData?: (Uint8Array | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an OuterEnvelope. */
            type $Shape = group_call.ParticipantToParticipant.OuterEnvelope.$Properties;
        }
        /**
         * Properties of a Handshake.
         * @deprecated Use group_call.ParticipantToParticipant.Handshake.$Properties instead.
         */
        interface IHandshake extends group_call.ParticipantToParticipant.Handshake.$Properties {
        }
        type HandshakeEncodable = types.WeakOpaque<IHandshake, {
            readonly HandshakeEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Handshake. */
        class Handshake {
            /**
             * Constructs a new Handshake.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToParticipant.Handshake.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /**
             * Encodes the specified Handshake message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.verify|verify} messages.
             * @param message Handshake message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToParticipant.HandshakeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Handshake message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToParticipant.Handshake & group_call.ParticipantToParticipant.Handshake.$Shape} Handshake
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake & group_call.ParticipantToParticipant.Handshake.$Shape;
        }
        namespace Handshake {
            /** Properties of a Handshake. */
            interface $Properties {
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Handshake. */
            type $Shape = group_call.ParticipantToParticipant.Handshake.$Properties;
            /**
             * Properties of a HelloEnvelope.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.HelloEnvelope.$Properties instead.
             */
            interface IHelloEnvelope extends group_call.ParticipantToParticipant.Handshake.HelloEnvelope.$Properties {
            }
            type HelloEnvelopeEncodable = types.WeakOpaque<IHelloEnvelope, {
                readonly HelloEnvelopeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a HelloEnvelope. */
            class HelloEnvelope {
                /**
                 * Constructs a new HelloEnvelope.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.HelloEnvelope.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** HelloEnvelope padding. */
                padding: Uint8Array;
                /** HelloEnvelope hello. */
                hello?: (group_call.ParticipantToParticipant.Handshake.Hello | null);
                /** HelloEnvelope guestHello. */
                guestHello?: (group_call.ParticipantToParticipant.Handshake.GuestHello | null);
                /** HelloEnvelope content. */
                content?: ("hello" | "guestHello");
                /**
                 * Encodes the specified HelloEnvelope message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.HelloEnvelope.verify|verify} messages.
                 * @param message HelloEnvelope message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.HelloEnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a HelloEnvelope message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.HelloEnvelope & group_call.ParticipantToParticipant.Handshake.HelloEnvelope.$Shape} HelloEnvelope
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.HelloEnvelope & group_call.ParticipantToParticipant.Handshake.HelloEnvelope.$Shape;
            }
            namespace HelloEnvelope {
                /** Properties of a HelloEnvelope. */
                interface $Properties {
                    /** HelloEnvelope padding */
                    padding?: (Uint8Array | null);
                    /** HelloEnvelope hello */
                    hello?: (group_call.ParticipantToParticipant.Handshake.Hello | null);
                    /** HelloEnvelope guestHello */
                    guestHello?: (group_call.ParticipantToParticipant.Handshake.GuestHello | null);
                    /** HelloEnvelope content */
                    content?: ("hello" | "guestHello");
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Narrowed shape of a HelloEnvelope. */
                type $Shape = {
                    padding?: Uint8Array | null;
                    hello?: group_call.ParticipantToParticipant.Handshake.Hello.$Shape | null;
                    guestHello?: group_call.ParticipantToParticipant.Handshake.GuestHello.$Shape | null;
                    $unknowns?: readonly Uint8Array[];
                } & (({
                    content?: undefined;
                    hello?: null;
                    guestHello?: null;
                } | {
                    content?: "hello";
                    hello: group_call.ParticipantToParticipant.Handshake.Hello.$Shape;
                    guestHello?: null;
                } | {
                    content?: "guestHello";
                    hello?: null;
                    guestHello: group_call.ParticipantToParticipant.Handshake.GuestHello.$Shape;
                }));
            }
            /**
             * Properties of an AuthEnvelope.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.AuthEnvelope.$Properties instead.
             */
            interface IAuthEnvelope extends group_call.ParticipantToParticipant.Handshake.AuthEnvelope.$Properties {
            }
            type AuthEnvelopeEncodable = types.WeakOpaque<IAuthEnvelope, {
                readonly AuthEnvelopeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an AuthEnvelope. */
            class AuthEnvelope {
                /**
                 * Constructs a new AuthEnvelope.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.AuthEnvelope.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** AuthEnvelope padding. */
                padding: Uint8Array;
                /** AuthEnvelope auth. */
                auth?: (group_call.ParticipantToParticipant.Handshake.Auth | null);
                /** AuthEnvelope guestAuth. */
                guestAuth?: (group_call.ParticipantToParticipant.Handshake.GuestAuth | null);
                /** AuthEnvelope content. */
                content?: ("auth" | "guestAuth");
                /**
                 * Encodes the specified AuthEnvelope message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.AuthEnvelope.verify|verify} messages.
                 * @param message AuthEnvelope message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.AuthEnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an AuthEnvelope message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.AuthEnvelope & group_call.ParticipantToParticipant.Handshake.AuthEnvelope.$Shape} AuthEnvelope
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.AuthEnvelope & group_call.ParticipantToParticipant.Handshake.AuthEnvelope.$Shape;
            }
            namespace AuthEnvelope {
                /** Properties of an AuthEnvelope. */
                interface $Properties {
                    /** AuthEnvelope padding */
                    padding?: (Uint8Array | null);
                    /** AuthEnvelope auth */
                    auth?: (group_call.ParticipantToParticipant.Handshake.Auth | null);
                    /** AuthEnvelope guestAuth */
                    guestAuth?: (group_call.ParticipantToParticipant.Handshake.GuestAuth | null);
                    /** AuthEnvelope content */
                    content?: ("auth" | "guestAuth");
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Narrowed shape of an AuthEnvelope. */
                type $Shape = {
                    padding?: Uint8Array | null;
                    auth?: group_call.ParticipantToParticipant.Handshake.Auth.$Shape | null;
                    guestAuth?: group_call.ParticipantToParticipant.Handshake.GuestAuth.$Shape | null;
                    $unknowns?: readonly Uint8Array[];
                } & (({
                    content?: undefined;
                    auth?: null;
                    guestAuth?: null;
                } | {
                    content?: "auth";
                    auth: group_call.ParticipantToParticipant.Handshake.Auth.$Shape;
                    guestAuth?: null;
                } | {
                    content?: "guestAuth";
                    auth?: null;
                    guestAuth: group_call.ParticipantToParticipant.Handshake.GuestAuth.$Shape;
                }));
            }
            /**
             * Properties of a Hello.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.Hello.$Properties instead.
             */
            interface IHello extends group_call.ParticipantToParticipant.Handshake.Hello.$Properties {
            }
            type HelloEncodable = types.WeakOpaque<IHello, {
                readonly HelloEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Hello. */
            class Hello {
                /**
                 * Constructs a new Hello.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.Hello.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Hello identity. */
                identity: string;
                /** Hello nickname. */
                nickname: string;
                /** Hello pck. */
                pck: Uint8Array;
                /** Hello pcck. */
                pcck: Uint8Array;
                /**
                 * Encodes the specified Hello message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.Hello.verify|verify} messages.
                 * @param message Hello message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.HelloEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Hello message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.Hello & group_call.ParticipantToParticipant.Handshake.Hello.$Shape} Hello
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.Hello & group_call.ParticipantToParticipant.Handshake.Hello.$Shape;
            }
            namespace Hello {
                /** Properties of a Hello. */
                interface $Properties {
                    /** Hello identity */
                    identity?: (string | null);
                    /** Hello nickname */
                    nickname?: (string | null);
                    /** Hello pck */
                    pck?: (Uint8Array | null);
                    /** Hello pcck */
                    pcck?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Hello. */
                type $Shape = group_call.ParticipantToParticipant.Handshake.Hello.$Properties;
            }
            /**
             * Properties of an Auth.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.Auth.$Properties instead.
             */
            interface IAuth extends group_call.ParticipantToParticipant.Handshake.Auth.$Properties {
            }
            type AuthEncodable = types.WeakOpaque<IAuth, {
                readonly AuthEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Auth. */
            class Auth {
                /**
                 * Constructs a new Auth.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.Auth.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Auth pck. */
                pck: Uint8Array;
                /** Auth pcck. */
                pcck: Uint8Array;
                /** Auth deprecatedEarlyMediaKeys. */
                deprecatedEarlyMediaKeys: readonly group_call.ParticipantToParticipant.MediaKey[];
                /**
                 * Encodes the specified Auth message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.Auth.verify|verify} messages.
                 * @param message Auth message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.AuthEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Auth message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.Auth & group_call.ParticipantToParticipant.Handshake.Auth.$Shape} Auth
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.Auth & group_call.ParticipantToParticipant.Handshake.Auth.$Shape;
            }
            namespace Auth {
                /** Properties of an Auth. */
                interface $Properties {
                    /** Auth pck */
                    pck?: (Uint8Array | null);
                    /** Auth pcck */
                    pcck?: (Uint8Array | null);
                    /** Auth deprecatedEarlyMediaKeys */
                    deprecatedEarlyMediaKeys?: (readonly group_call.ParticipantToParticipant.MediaKey[] | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Auth. */
                type $Shape = group_call.ParticipantToParticipant.Handshake.Auth.$Properties;
            }
            /**
             * Properties of a GuestHello.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.GuestHello.$Properties instead.
             */
            interface IGuestHello extends group_call.ParticipantToParticipant.Handshake.GuestHello.$Properties {
            }
            type GuestHelloEncodable = types.WeakOpaque<IGuestHello, {
                readonly GuestHelloEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a GuestHello. */
            class GuestHello {
                /**
                 * Constructs a new GuestHello.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.GuestHello.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** GuestHello name. */
                name: string;
                /** GuestHello pck. */
                pck: Uint8Array;
                /** GuestHello pcck. */
                pcck: Uint8Array;
                /**
                 * Encodes the specified GuestHello message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.GuestHello.verify|verify} messages.
                 * @param message GuestHello message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.GuestHelloEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a GuestHello message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.GuestHello & group_call.ParticipantToParticipant.Handshake.GuestHello.$Shape} GuestHello
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.GuestHello & group_call.ParticipantToParticipant.Handshake.GuestHello.$Shape;
            }
            namespace GuestHello {
                /** Properties of a GuestHello. */
                interface $Properties {
                    /** GuestHello name */
                    name?: (string | null);
                    /** GuestHello pck */
                    pck?: (Uint8Array | null);
                    /** GuestHello pcck */
                    pcck?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a GuestHello. */
                type $Shape = group_call.ParticipantToParticipant.Handshake.GuestHello.$Properties;
            }
            /**
             * Properties of a GuestAuth.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.GuestAuth.$Properties instead.
             */
            interface IGuestAuth extends group_call.ParticipantToParticipant.Handshake.GuestAuth.$Properties {
            }
            type GuestAuthEncodable = types.WeakOpaque<IGuestAuth, {
                readonly GuestAuthEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a GuestAuth. */
            class GuestAuth {
                /**
                 * Constructs a new GuestAuth.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.GuestAuth.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** GuestAuth pck. */
                pck: Uint8Array;
                /** GuestAuth pcck. */
                pcck: Uint8Array;
                /**
                 * Encodes the specified GuestAuth message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.GuestAuth.verify|verify} messages.
                 * @param message GuestAuth message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.GuestAuthEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a GuestAuth message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.GuestAuth & group_call.ParticipantToParticipant.Handshake.GuestAuth.$Shape} GuestAuth
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.GuestAuth & group_call.ParticipantToParticipant.Handshake.GuestAuth.$Shape;
            }
            namespace GuestAuth {
                /** Properties of a GuestAuth. */
                interface $Properties {
                    /** GuestAuth pck */
                    pck?: (Uint8Array | null);
                    /** GuestAuth pcck */
                    pcck?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a GuestAuth. */
                type $Shape = group_call.ParticipantToParticipant.Handshake.GuestAuth.$Properties;
            }
            /**
             * Properties of an ApprovalEnvelope.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.ApprovalEnvelope.$Properties instead.
             */
            interface IApprovalEnvelope extends group_call.ParticipantToParticipant.Handshake.ApprovalEnvelope.$Properties {
            }
            type ApprovalEnvelopeEncodable = types.WeakOpaque<IApprovalEnvelope, {
                readonly ApprovalEnvelopeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an ApprovalEnvelope. */
            class ApprovalEnvelope {
                /**
                 * Constructs a new ApprovalEnvelope.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.ApprovalEnvelope.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** ApprovalEnvelope padding. */
                padding: Uint8Array;
                /** ApprovalEnvelope grantApproval. */
                grantApproval?: (group_call.ParticipantToParticipant.Handshake.GrantApproval | null);
                /** ApprovalEnvelope approval. */
                approval?: (group_call.ParticipantToParticipant.Handshake.Approval | null);
                /** ApprovalEnvelope content. */
                content?: ("grantApproval" | "approval");
                /**
                 * Encodes the specified ApprovalEnvelope message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.ApprovalEnvelope.verify|verify} messages.
                 * @param message ApprovalEnvelope message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.ApprovalEnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an ApprovalEnvelope message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.ApprovalEnvelope & group_call.ParticipantToParticipant.Handshake.ApprovalEnvelope.$Shape} ApprovalEnvelope
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.ApprovalEnvelope & group_call.ParticipantToParticipant.Handshake.ApprovalEnvelope.$Shape;
            }
            namespace ApprovalEnvelope {
                /** Properties of an ApprovalEnvelope. */
                interface $Properties {
                    /** ApprovalEnvelope padding */
                    padding?: (Uint8Array | null);
                    /** ApprovalEnvelope grantApproval */
                    grantApproval?: (group_call.ParticipantToParticipant.Handshake.GrantApproval | null);
                    /** ApprovalEnvelope approval */
                    approval?: (group_call.ParticipantToParticipant.Handshake.Approval | null);
                    /** ApprovalEnvelope content */
                    content?: ("grantApproval" | "approval");
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Narrowed shape of an ApprovalEnvelope. */
                type $Shape = {
                    padding?: Uint8Array | null;
                    grantApproval?: group_call.ParticipantToParticipant.Handshake.GrantApproval.$Shape | null;
                    approval?: group_call.ParticipantToParticipant.Handshake.Approval.$Shape | null;
                    $unknowns?: readonly Uint8Array[];
                } & (({
                    content?: undefined;
                    grantApproval?: null;
                    approval?: null;
                } | {
                    content?: "grantApproval";
                    grantApproval: group_call.ParticipantToParticipant.Handshake.GrantApproval.$Shape;
                    approval?: null;
                } | {
                    content?: "approval";
                    grantApproval?: null;
                    approval: group_call.ParticipantToParticipant.Handshake.Approval.$Shape;
                }));
            }
            /**
             * Properties of a GrantApproval.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.GrantApproval.$Properties instead.
             */
            interface IGrantApproval extends group_call.ParticipantToParticipant.Handshake.GrantApproval.$Properties {
            }
            type GrantApprovalEncodable = types.WeakOpaque<IGrantApproval, {
                readonly GrantApprovalEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a GrantApproval. */
            class GrantApproval {
                /**
                 * Constructs a new GrantApproval.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.GrantApproval.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** GrantApproval signature. */
                signature: Uint8Array;
                /**
                 * Encodes the specified GrantApproval message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.GrantApproval.verify|verify} messages.
                 * @param message GrantApproval message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.GrantApprovalEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a GrantApproval message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.GrantApproval & group_call.ParticipantToParticipant.Handshake.GrantApproval.$Shape} GrantApproval
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.GrantApproval & group_call.ParticipantToParticipant.Handshake.GrantApproval.$Shape;
            }
            namespace GrantApproval {
                /** Properties of a GrantApproval. */
                interface $Properties {
                    /** GrantApproval signature */
                    signature?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a GrantApproval. */
                type $Shape = group_call.ParticipantToParticipant.Handshake.GrantApproval.$Properties;
            }
            /**
             * Properties of an Approval.
             * @deprecated Use group_call.ParticipantToParticipant.Handshake.Approval.$Properties instead.
             */
            interface IApproval extends group_call.ParticipantToParticipant.Handshake.Approval.$Properties {
            }
            type ApprovalEncodable = types.WeakOpaque<IApproval, {
                readonly ApprovalEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Approval. */
            class Approval {
                /**
                 * Constructs a new Approval.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Handshake.Approval.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Approval signature. */
                signature: Uint8Array;
                /**
                 * Encodes the specified Approval message. Does not implicitly {@link group_call.ParticipantToParticipant.Handshake.Approval.verify|verify} messages.
                 * @param message Approval message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Handshake.ApprovalEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Approval message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Handshake.Approval & group_call.ParticipantToParticipant.Handshake.Approval.$Shape} Approval
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Handshake.Approval & group_call.ParticipantToParticipant.Handshake.Approval.$Shape;
            }
            namespace Approval {
                /** Properties of an Approval. */
                interface $Properties {
                    /** Approval signature */
                    signature?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Approval. */
                type $Shape = group_call.ParticipantToParticipant.Handshake.Approval.$Properties;
            }
        }
        /**
         * Properties of an Envelope.
         * @deprecated Use group_call.ParticipantToParticipant.Envelope.$Properties instead.
         */
        interface IEnvelope extends group_call.ParticipantToParticipant.Envelope.$Properties {
        }
        type EnvelopeEncodable = types.WeakOpaque<IEnvelope, {
            readonly EnvelopeEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Envelope. */
        class Envelope {
            /**
             * Constructs a new Envelope.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToParticipant.Envelope.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Envelope padding. */
            padding: Uint8Array;
            /** Envelope rekey. */
            rekey?: (group_call.ParticipantToParticipant.MediaKey | null);
            /** Envelope captureState. */
            captureState?: (group_call.ParticipantToParticipant.CaptureState | null);
            /** Envelope moderatorEnvelope. */
            moderatorEnvelope?: (group_call.ParticipantToParticipant.Moderator.Envelope | null);
            /** Envelope content. */
            content?: ("rekey" | "captureState" | "moderatorEnvelope");
            /**
             * Encodes the specified Envelope message. Does not implicitly {@link group_call.ParticipantToParticipant.Envelope.verify|verify} messages.
             * @param message Envelope message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToParticipant.EnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Envelope message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToParticipant.Envelope & group_call.ParticipantToParticipant.Envelope.$Shape} Envelope
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Envelope & group_call.ParticipantToParticipant.Envelope.$Shape;
        }
        namespace Envelope {
            /** Properties of an Envelope. */
            interface $Properties {
                /** Envelope padding */
                padding?: (Uint8Array | null);
                /** Envelope rekey */
                rekey?: (group_call.ParticipantToParticipant.MediaKey | null);
                /** Envelope captureState */
                captureState?: (group_call.ParticipantToParticipant.CaptureState | null);
                /** Envelope moderatorEnvelope */
                moderatorEnvelope?: (group_call.ParticipantToParticipant.Moderator.Envelope | null);
                /** Envelope content */
                content?: ("rekey" | "captureState" | "moderatorEnvelope");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of an Envelope. */
            type $Shape = {
                padding?: Uint8Array | null;
                rekey?: group_call.ParticipantToParticipant.MediaKey.$Shape | null;
                captureState?: group_call.ParticipantToParticipant.CaptureState.$Shape | null;
                moderatorEnvelope?: group_call.ParticipantToParticipant.Moderator.Envelope.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                content?: undefined;
                rekey?: null;
                captureState?: null;
                moderatorEnvelope?: null;
            } | {
                content?: "rekey";
                rekey: group_call.ParticipantToParticipant.MediaKey.$Shape;
                captureState?: null;
                moderatorEnvelope?: null;
            } | {
                content?: "captureState";
                rekey?: null;
                captureState: group_call.ParticipantToParticipant.CaptureState.$Shape;
                moderatorEnvelope?: null;
            } | {
                content?: "moderatorEnvelope";
                rekey?: null;
                captureState?: null;
                moderatorEnvelope: group_call.ParticipantToParticipant.Moderator.Envelope.$Shape;
            }));
        }
        /**
         * Properties of a Moderator.
         * @deprecated Use group_call.ParticipantToParticipant.Moderator.$Properties instead.
         */
        interface IModerator extends group_call.ParticipantToParticipant.Moderator.$Properties {
        }
        type ModeratorEncodable = types.WeakOpaque<IModerator, {
            readonly ModeratorEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Moderator. */
        class Moderator {
            /**
             * Constructs a new Moderator.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToParticipant.Moderator.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /**
             * Encodes the specified Moderator message. Does not implicitly {@link group_call.ParticipantToParticipant.Moderator.verify|verify} messages.
             * @param message Moderator message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToParticipant.ModeratorEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Moderator message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToParticipant.Moderator & group_call.ParticipantToParticipant.Moderator.$Shape} Moderator
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Moderator & group_call.ParticipantToParticipant.Moderator.$Shape;
        }
        namespace Moderator {
            /** Properties of a Moderator. */
            interface $Properties {
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Moderator. */
            type $Shape = group_call.ParticipantToParticipant.Moderator.$Properties;
            /**
             * Properties of an Envelope.
             * @deprecated Use group_call.ParticipantToParticipant.Moderator.Envelope.$Properties instead.
             */
            interface IEnvelope extends group_call.ParticipantToParticipant.Moderator.Envelope.$Properties {
            }
            type EnvelopeEncodable = types.WeakOpaque<IEnvelope, {
                readonly EnvelopeEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Envelope. */
            class Envelope {
                /**
                 * Constructs a new Envelope.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Moderator.Envelope.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Envelope content. */
                content: Uint8Array;
                /** Envelope signature. */
                signature: Uint8Array;
                /**
                 * Encodes the specified Envelope message. Does not implicitly {@link group_call.ParticipantToParticipant.Moderator.Envelope.verify|verify} messages.
                 * @param message Envelope message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Moderator.EnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Envelope message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Moderator.Envelope & group_call.ParticipantToParticipant.Moderator.Envelope.$Shape} Envelope
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Moderator.Envelope & group_call.ParticipantToParticipant.Moderator.Envelope.$Shape;
            }
            namespace Envelope {
                /** Properties of an Envelope. */
                interface $Properties {
                    /** Envelope content */
                    content?: (Uint8Array | null);
                    /** Envelope signature */
                    signature?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Envelope. */
                type $Shape = group_call.ParticipantToParticipant.Moderator.Envelope.$Properties;
                /**
                 * Properties of a Content.
                 * @deprecated Use group_call.ParticipantToParticipant.Moderator.Envelope.Content.$Properties instead.
                 */
                interface IContent extends group_call.ParticipantToParticipant.Moderator.Envelope.Content.$Properties {
                }
                type ContentEncodable = types.WeakOpaque<IContent, {
                    readonly ContentEncodable: unique symbol;
                } & tag.ProtobufMessage>;
                /** Represents a Content. */
                class Content {
                    /**
                     * Constructs a new Content.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: group_call.ParticipantToParticipant.Moderator.Envelope.Content.$Properties);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                    /** Content reportAsModerator. */
                    reportAsModerator?: (group_call.ParticipantToParticipant.Moderator.ReportAsModerator | null);
                    /** Content promoteToModerator. */
                    promoteToModerator?: (group_call.ParticipantToParticipant.Moderator.PromoteToModerator | null);
                    /** Content forceLeave. */
                    forceLeave?: (group_call.ParticipantToParticipant.Moderator.ForceLeave | null);
                    /** Content forceCaptureStateOff. */
                    forceCaptureStateOff?: (group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff | null);
                    /** Content content. */
                    content?: ("reportAsModerator" | "promoteToModerator" | "forceLeave" | "forceCaptureStateOff");
                    /**
                     * Encodes the specified Content message. Does not implicitly {@link group_call.ParticipantToParticipant.Moderator.Envelope.Content.verify|verify} messages.
                     * @param message Content message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    static encode(message: group_call.ParticipantToParticipant.Moderator.Envelope.ContentEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                    /**
                     * Decodes a Content message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {group_call.ParticipantToParticipant.Moderator.Envelope.Content & group_call.ParticipantToParticipant.Moderator.Envelope.Content.$Shape} Content
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Moderator.Envelope.Content & group_call.ParticipantToParticipant.Moderator.Envelope.Content.$Shape;
                }
                namespace Content {
                    /** Properties of a Content. */
                    interface $Properties {
                        /** Content reportAsModerator */
                        reportAsModerator?: (group_call.ParticipantToParticipant.Moderator.ReportAsModerator | null);
                        /** Content promoteToModerator */
                        promoteToModerator?: (group_call.ParticipantToParticipant.Moderator.PromoteToModerator | null);
                        /** Content forceLeave */
                        forceLeave?: (group_call.ParticipantToParticipant.Moderator.ForceLeave | null);
                        /** Content forceCaptureStateOff */
                        forceCaptureStateOff?: (group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff | null);
                        /** Content content */
                        content?: ("reportAsModerator" | "promoteToModerator" | "forceLeave" | "forceCaptureStateOff");
                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: readonly Uint8Array[];
                    }
                    /** Narrowed shape of a Content. */
                    type $Shape = {
                        reportAsModerator?: group_call.ParticipantToParticipant.Moderator.ReportAsModerator.$Shape | null;
                        promoteToModerator?: group_call.ParticipantToParticipant.Moderator.PromoteToModerator.$Shape | null;
                        forceLeave?: group_call.ParticipantToParticipant.Moderator.ForceLeave.$Shape | null;
                        forceCaptureStateOff?: group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.$Shape | null;
                        $unknowns?: readonly Uint8Array[];
                    } & (({
                        content?: undefined;
                        reportAsModerator?: null;
                        promoteToModerator?: null;
                        forceLeave?: null;
                        forceCaptureStateOff?: null;
                    } | {
                        content?: "reportAsModerator";
                        reportAsModerator: group_call.ParticipantToParticipant.Moderator.ReportAsModerator.$Shape;
                        promoteToModerator?: null;
                        forceLeave?: null;
                        forceCaptureStateOff?: null;
                    } | {
                        content?: "promoteToModerator";
                        reportAsModerator?: null;
                        promoteToModerator: group_call.ParticipantToParticipant.Moderator.PromoteToModerator.$Shape;
                        forceLeave?: null;
                        forceCaptureStateOff?: null;
                    } | {
                        content?: "forceLeave";
                        reportAsModerator?: null;
                        promoteToModerator?: null;
                        forceLeave: group_call.ParticipantToParticipant.Moderator.ForceLeave.$Shape;
                        forceCaptureStateOff?: null;
                    } | {
                        content?: "forceCaptureStateOff";
                        reportAsModerator?: null;
                        promoteToModerator?: null;
                        forceLeave?: null;
                        forceCaptureStateOff: group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.$Shape;
                    }));
                }
            }
            /**
             * Properties of a ReportAsModerator.
             * @deprecated Use group_call.ParticipantToParticipant.Moderator.ReportAsModerator.$Properties instead.
             */
            interface IReportAsModerator extends group_call.ParticipantToParticipant.Moderator.ReportAsModerator.$Properties {
            }
            type ReportAsModeratorEncodable = types.WeakOpaque<IReportAsModerator, {
                readonly ReportAsModeratorEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a ReportAsModerator. */
            class ReportAsModerator {
                /**
                 * Constructs a new ReportAsModerator.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Moderator.ReportAsModerator.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /**
                 * Encodes the specified ReportAsModerator message. Does not implicitly {@link group_call.ParticipantToParticipant.Moderator.ReportAsModerator.verify|verify} messages.
                 * @param message ReportAsModerator message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Moderator.ReportAsModeratorEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a ReportAsModerator message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Moderator.ReportAsModerator & group_call.ParticipantToParticipant.Moderator.ReportAsModerator.$Shape} ReportAsModerator
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Moderator.ReportAsModerator & group_call.ParticipantToParticipant.Moderator.ReportAsModerator.$Shape;
            }
            namespace ReportAsModerator {
                /** Properties of a ReportAsModerator. */
                interface $Properties {
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a ReportAsModerator. */
                type $Shape = group_call.ParticipantToParticipant.Moderator.ReportAsModerator.$Properties;
            }
            /**
             * Properties of a PromoteToModerator.
             * @deprecated Use group_call.ParticipantToParticipant.Moderator.PromoteToModerator.$Properties instead.
             */
            interface IPromoteToModerator extends group_call.ParticipantToParticipant.Moderator.PromoteToModerator.$Properties {
            }
            type PromoteToModeratorEncodable = types.WeakOpaque<IPromoteToModerator, {
                readonly PromoteToModeratorEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a PromoteToModerator. */
            class PromoteToModerator {
                /**
                 * Constructs a new PromoteToModerator.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Moderator.PromoteToModerator.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** PromoteToModerator gcmk. */
                gcmk: Uint8Array;
                /**
                 * Encodes the specified PromoteToModerator message. Does not implicitly {@link group_call.ParticipantToParticipant.Moderator.PromoteToModerator.verify|verify} messages.
                 * @param message PromoteToModerator message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Moderator.PromoteToModeratorEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a PromoteToModerator message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Moderator.PromoteToModerator & group_call.ParticipantToParticipant.Moderator.PromoteToModerator.$Shape} PromoteToModerator
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Moderator.PromoteToModerator & group_call.ParticipantToParticipant.Moderator.PromoteToModerator.$Shape;
            }
            namespace PromoteToModerator {
                /** Properties of a PromoteToModerator. */
                interface $Properties {
                    /** PromoteToModerator gcmk */
                    gcmk?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a PromoteToModerator. */
                type $Shape = group_call.ParticipantToParticipant.Moderator.PromoteToModerator.$Properties;
            }
            /**
             * Properties of a ForceLeave.
             * @deprecated Use group_call.ParticipantToParticipant.Moderator.ForceLeave.$Properties instead.
             */
            interface IForceLeave extends group_call.ParticipantToParticipant.Moderator.ForceLeave.$Properties {
            }
            type ForceLeaveEncodable = types.WeakOpaque<IForceLeave, {
                readonly ForceLeaveEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a ForceLeave. */
            class ForceLeave {
                /**
                 * Constructs a new ForceLeave.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Moderator.ForceLeave.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /**
                 * Encodes the specified ForceLeave message. Does not implicitly {@link group_call.ParticipantToParticipant.Moderator.ForceLeave.verify|verify} messages.
                 * @param message ForceLeave message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Moderator.ForceLeaveEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a ForceLeave message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Moderator.ForceLeave & group_call.ParticipantToParticipant.Moderator.ForceLeave.$Shape} ForceLeave
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Moderator.ForceLeave & group_call.ParticipantToParticipant.Moderator.ForceLeave.$Shape;
            }
            namespace ForceLeave {
                /** Properties of a ForceLeave. */
                interface $Properties {
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a ForceLeave. */
                type $Shape = group_call.ParticipantToParticipant.Moderator.ForceLeave.$Properties;
            }
            /**
             * Properties of a ForceCaptureStateOff.
             * @deprecated Use group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.$Properties instead.
             */
            interface IForceCaptureStateOff extends group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.$Properties {
            }
            type ForceCaptureStateOffEncodable = types.WeakOpaque<IForceCaptureStateOff, {
                readonly ForceCaptureStateOffEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a ForceCaptureStateOff. */
            class ForceCaptureStateOff {
                /**
                 * Constructs a new ForceCaptureStateOff.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** ForceCaptureStateOff device. */
                device: group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.Device;
                /**
                 * Encodes the specified ForceCaptureStateOff message. Does not implicitly {@link group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.verify|verify} messages.
                 * @param message ForceCaptureStateOff message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOffEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a ForceCaptureStateOff message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff & group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.$Shape} ForceCaptureStateOff
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff & group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.$Shape;
            }
            namespace ForceCaptureStateOff {
                /** Properties of a ForceCaptureStateOff. */
                interface $Properties {
                    /** ForceCaptureStateOff device */
                    device?: (group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.Device | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a ForceCaptureStateOff. */
                type $Shape = group_call.ParticipantToParticipant.Moderator.ForceCaptureStateOff.$Properties;
                /** Device enum. */
                enum Device {
                    /** ALL value */
                    ALL = 0,
                    /** MICROPHONE value */
                    MICROPHONE = 1,
                    /** CAMERA value */
                    CAMERA = 2,
                    /** SCREEN value */
                    SCREEN = 3
                }
            }
        }
        /**
         * Properties of a MediaKey.
         * @deprecated Use group_call.ParticipantToParticipant.MediaKey.$Properties instead.
         */
        interface IMediaKey extends group_call.ParticipantToParticipant.MediaKey.$Properties {
        }
        type MediaKeyEncodable = types.WeakOpaque<IMediaKey, {
            readonly MediaKeyEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a MediaKey. */
        class MediaKey {
            /**
             * Constructs a new MediaKey.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToParticipant.MediaKey.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** MediaKey epoch. */
            epoch: number;
            /** MediaKey ratchetCounter. */
            ratchetCounter: number;
            /** MediaKey pcmk. */
            pcmk: Uint8Array;
            /**
             * Encodes the specified MediaKey message. Does not implicitly {@link group_call.ParticipantToParticipant.MediaKey.verify|verify} messages.
             * @param message MediaKey message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToParticipant.MediaKeyEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a MediaKey message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToParticipant.MediaKey & group_call.ParticipantToParticipant.MediaKey.$Shape} MediaKey
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.MediaKey & group_call.ParticipantToParticipant.MediaKey.$Shape;
        }
        namespace MediaKey {
            /** Properties of a MediaKey. */
            interface $Properties {
                /** MediaKey epoch */
                epoch?: (number | null);
                /** MediaKey ratchetCounter */
                ratchetCounter?: (number | null);
                /** MediaKey pcmk */
                pcmk?: (Uint8Array | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a MediaKey. */
            type $Shape = group_call.ParticipantToParticipant.MediaKey.$Properties;
        }
        /**
         * Properties of a CaptureState.
         * @deprecated Use group_call.ParticipantToParticipant.CaptureState.$Properties instead.
         */
        interface ICaptureState extends group_call.ParticipantToParticipant.CaptureState.$Properties {
        }
        type CaptureStateEncodable = types.WeakOpaque<ICaptureState, {
            readonly CaptureStateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a CaptureState. */
        class CaptureState {
            /**
             * Constructs a new CaptureState.
             * @param [properties] Properties to set
             */
            constructor(properties?: group_call.ParticipantToParticipant.CaptureState.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** CaptureState microphone. */
            microphone?: (group_call.ParticipantToParticipant.CaptureState.Microphone | null);
            /** CaptureState camera. */
            camera?: (group_call.ParticipantToParticipant.CaptureState.Camera | null);
            /** CaptureState screen. */
            screen?: (group_call.ParticipantToParticipant.CaptureState.Screen | null);
            /** CaptureState state. */
            state?: ("microphone" | "camera" | "screen");
            /**
             * Encodes the specified CaptureState message. Does not implicitly {@link group_call.ParticipantToParticipant.CaptureState.verify|verify} messages.
             * @param message CaptureState message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: group_call.ParticipantToParticipant.CaptureStateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a CaptureState message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {group_call.ParticipantToParticipant.CaptureState & group_call.ParticipantToParticipant.CaptureState.$Shape} CaptureState
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.CaptureState & group_call.ParticipantToParticipant.CaptureState.$Shape;
        }
        namespace CaptureState {
            /** Properties of a CaptureState. */
            interface $Properties {
                /** CaptureState microphone */
                microphone?: (group_call.ParticipantToParticipant.CaptureState.Microphone | null);
                /** CaptureState camera */
                camera?: (group_call.ParticipantToParticipant.CaptureState.Camera | null);
                /** CaptureState screen */
                screen?: (group_call.ParticipantToParticipant.CaptureState.Screen | null);
                /** CaptureState state */
                state?: ("microphone" | "camera" | "screen");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a CaptureState. */
            type $Shape = {
                microphone?: group_call.ParticipantToParticipant.CaptureState.Microphone.$Shape | null;
                camera?: group_call.ParticipantToParticipant.CaptureState.Camera.$Shape | null;
                screen?: group_call.ParticipantToParticipant.CaptureState.Screen.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                state?: undefined;
                microphone?: null;
                camera?: null;
                screen?: null;
            } | {
                state?: "microphone";
                microphone: group_call.ParticipantToParticipant.CaptureState.Microphone.$Shape;
                camera?: null;
                screen?: null;
            } | {
                state?: "camera";
                microphone?: null;
                camera: group_call.ParticipantToParticipant.CaptureState.Camera.$Shape;
                screen?: null;
            } | {
                state?: "screen";
                microphone?: null;
                camera?: null;
                screen: group_call.ParticipantToParticipant.CaptureState.Screen.$Shape;
            }));
            /**
             * Properties of a Microphone.
             * @deprecated Use group_call.ParticipantToParticipant.CaptureState.Microphone.$Properties instead.
             */
            interface IMicrophone extends group_call.ParticipantToParticipant.CaptureState.Microphone.$Properties {
            }
            type MicrophoneEncodable = types.WeakOpaque<IMicrophone, {
                readonly MicrophoneEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Microphone. */
            class Microphone {
                /**
                 * Constructs a new Microphone.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.CaptureState.Microphone.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Microphone on. */
                on?: (common.Unit | null);
                /** Microphone off. */
                off?: (common.Unit | null);
                /** Microphone state. */
                state?: ("on" | "off");
                /**
                 * Encodes the specified Microphone message. Does not implicitly {@link group_call.ParticipantToParticipant.CaptureState.Microphone.verify|verify} messages.
                 * @param message Microphone message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.CaptureState.MicrophoneEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Microphone message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.CaptureState.Microphone & group_call.ParticipantToParticipant.CaptureState.Microphone.$Shape} Microphone
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.CaptureState.Microphone & group_call.ParticipantToParticipant.CaptureState.Microphone.$Shape;
            }
            namespace Microphone {
                /** Properties of a Microphone. */
                interface $Properties {
                    /** Microphone on */
                    on?: (common.Unit | null);
                    /** Microphone off */
                    off?: (common.Unit | null);
                    /** Microphone state */
                    state?: ("on" | "off");
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Narrowed shape of a Microphone. */
                type $Shape = {
                    on?: common.Unit.$Shape | null;
                    off?: common.Unit.$Shape | null;
                    $unknowns?: readonly Uint8Array[];
                } & (({
                    state?: undefined;
                    on?: null;
                    off?: null;
                } | {
                    state?: "on";
                    on: common.Unit.$Shape;
                    off?: null;
                } | {
                    state?: "off";
                    on?: null;
                    off: common.Unit.$Shape;
                }));
            }
            /**
             * Properties of a Camera.
             * @deprecated Use group_call.ParticipantToParticipant.CaptureState.Camera.$Properties instead.
             */
            interface ICamera extends group_call.ParticipantToParticipant.CaptureState.Camera.$Properties {
            }
            type CameraEncodable = types.WeakOpaque<ICamera, {
                readonly CameraEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Camera. */
            class Camera {
                /**
                 * Constructs a new Camera.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.CaptureState.Camera.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Camera on. */
                on?: (common.Unit | null);
                /** Camera off. */
                off?: (common.Unit | null);
                /** Camera state. */
                state?: ("on" | "off");
                /**
                 * Encodes the specified Camera message. Does not implicitly {@link group_call.ParticipantToParticipant.CaptureState.Camera.verify|verify} messages.
                 * @param message Camera message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.CaptureState.CameraEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Camera message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.CaptureState.Camera & group_call.ParticipantToParticipant.CaptureState.Camera.$Shape} Camera
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.CaptureState.Camera & group_call.ParticipantToParticipant.CaptureState.Camera.$Shape;
            }
            namespace Camera {
                /** Properties of a Camera. */
                interface $Properties {
                    /** Camera on */
                    on?: (common.Unit | null);
                    /** Camera off */
                    off?: (common.Unit | null);
                    /** Camera state */
                    state?: ("on" | "off");
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Narrowed shape of a Camera. */
                type $Shape = {
                    on?: common.Unit.$Shape | null;
                    off?: common.Unit.$Shape | null;
                    $unknowns?: readonly Uint8Array[];
                } & (({
                    state?: undefined;
                    on?: null;
                    off?: null;
                } | {
                    state?: "on";
                    on: common.Unit.$Shape;
                    off?: null;
                } | {
                    state?: "off";
                    on?: null;
                    off: common.Unit.$Shape;
                }));
            }
            /**
             * Properties of a Screen.
             * @deprecated Use group_call.ParticipantToParticipant.CaptureState.Screen.$Properties instead.
             */
            interface IScreen extends group_call.ParticipantToParticipant.CaptureState.Screen.$Properties {
            }
            type ScreenEncodable = types.WeakOpaque<IScreen, {
                readonly ScreenEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Screen. */
            class Screen {
                /**
                 * Constructs a new Screen.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: group_call.ParticipantToParticipant.CaptureState.Screen.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Screen on. */
                on?: (group_call.ParticipantToParticipant.CaptureState.Screen.On | null);
                /** Screen off. */
                off?: (common.Unit | null);
                /** Screen state. */
                state?: ("on" | "off");
                /**
                 * Encodes the specified Screen message. Does not implicitly {@link group_call.ParticipantToParticipant.CaptureState.Screen.verify|verify} messages.
                 * @param message Screen message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: group_call.ParticipantToParticipant.CaptureState.ScreenEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Screen message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {group_call.ParticipantToParticipant.CaptureState.Screen & group_call.ParticipantToParticipant.CaptureState.Screen.$Shape} Screen
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.CaptureState.Screen & group_call.ParticipantToParticipant.CaptureState.Screen.$Shape;
            }
            namespace Screen {
                /** Properties of a Screen. */
                interface $Properties {
                    /** Screen on */
                    on?: (group_call.ParticipantToParticipant.CaptureState.Screen.On | null);
                    /** Screen off */
                    off?: (common.Unit | null);
                    /** Screen state */
                    state?: ("on" | "off");
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Narrowed shape of a Screen. */
                type $Shape = {
                    on?: group_call.ParticipantToParticipant.CaptureState.Screen.On.$Shape | null;
                    off?: common.Unit.$Shape | null;
                    $unknowns?: readonly Uint8Array[];
                } & (({
                    state?: undefined;
                    on?: null;
                    off?: null;
                } | {
                    state?: "on";
                    on: group_call.ParticipantToParticipant.CaptureState.Screen.On.$Shape;
                    off?: null;
                } | {
                    state?: "off";
                    on?: null;
                    off: common.Unit.$Shape;
                }));
                /**
                 * Properties of an On.
                 * @deprecated Use group_call.ParticipantToParticipant.CaptureState.Screen.On.$Properties instead.
                 */
                interface IOn extends group_call.ParticipantToParticipant.CaptureState.Screen.On.$Properties {
                }
                type OnEncodable = types.WeakOpaque<IOn, {
                    readonly OnEncodable: unique symbol;
                } & tag.ProtobufMessage>;
                /** Represents an On. */
                class On {
                    /**
                     * Constructs a new On.
                     * @param [properties] Properties to set
                     */
                    constructor(properties?: group_call.ParticipantToParticipant.CaptureState.Screen.On.$Properties);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                    /** On startedAt. */
                    startedAt: Long;
                    /**
                     * Encodes the specified On message. Does not implicitly {@link group_call.ParticipantToParticipant.CaptureState.Screen.On.verify|verify} messages.
                     * @param message On message or plain object to encode
                     * @param [writer] Writer to encode to
                     * @returns Writer
                     */
                    static encode(message: group_call.ParticipantToParticipant.CaptureState.Screen.OnEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                    /**
                     * Decodes an On message from the specified reader or buffer.
                     * @param reader Reader or buffer to decode from
                     * @param [length] Message length if known beforehand
                     * @returns {group_call.ParticipantToParticipant.CaptureState.Screen.On & group_call.ParticipantToParticipant.CaptureState.Screen.On.$Shape} On
                     * @throws {Error} If the payload is not a reader or valid buffer
                     * @throws {$protobuf.util.ProtocolError} If required fields are missing
                     */
                    static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): group_call.ParticipantToParticipant.CaptureState.Screen.On & group_call.ParticipantToParticipant.CaptureState.Screen.On.$Shape;
                }
                namespace On {
                    /** Properties of an On. */
                    interface $Properties {
                        /** On startedAt */
                        startedAt?: (Long | null);
                        /** Unknown fields preserved while decoding when enabled */
                        $unknowns?: readonly Uint8Array[];
                    }
                    /** Shape of an On. */
                    type $Shape = group_call.ParticipantToParticipant.CaptureState.Screen.On.$Properties;
                }
            }
        }
    }
}
/** Namespace d2d_history. */
export namespace d2d_history {
    /**
     * Properties of a DdToSd.
     * @deprecated Use d2d_history.DdToSd.$Properties instead.
     */
    interface IDdToSd extends d2d_history.DdToSd.$Properties {
    }
    type DdToSdEncodable = types.WeakOpaque<IDdToSd, {
        readonly DdToSdEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DdToSd. */
    class DdToSd {
        /**
         * Constructs a new DdToSd.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.DdToSd.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DdToSd getSummary. */
        getSummary?: (d2d_history.GetSummary | null);
        /** DdToSd beginTransfer. */
        beginTransfer?: (d2d_history.BeginTransfer | null);
        /** DdToSd content. */
        content?: ("getSummary" | "beginTransfer");
        /**
         * Encodes the specified DdToSd message. Does not implicitly {@link d2d_history.DdToSd.verify|verify} messages.
         * @param message DdToSd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.DdToSdEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DdToSd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.DdToSd & d2d_history.DdToSd.$Shape} DdToSd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.DdToSd & d2d_history.DdToSd.$Shape;
    }
    namespace DdToSd {
        /** Properties of a DdToSd. */
        interface $Properties {
            /** DdToSd getSummary */
            getSummary?: (d2d_history.GetSummary | null);
            /** DdToSd beginTransfer */
            beginTransfer?: (d2d_history.BeginTransfer | null);
            /** DdToSd content */
            content?: ("getSummary" | "beginTransfer");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a DdToSd. */
        type $Shape = {
            getSummary?: d2d_history.GetSummary.$Shape | null;
            beginTransfer?: d2d_history.BeginTransfer.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            content?: undefined;
            getSummary?: null;
            beginTransfer?: null;
        } | {
            content?: "getSummary";
            getSummary: d2d_history.GetSummary.$Shape;
            beginTransfer?: null;
        } | {
            content?: "beginTransfer";
            getSummary?: null;
            beginTransfer: d2d_history.BeginTransfer.$Shape;
        }));
    }
    /**
     * Properties of a SdToDd.
     * @deprecated Use d2d_history.SdToDd.$Properties instead.
     */
    interface ISdToDd extends d2d_history.SdToDd.$Properties {
    }
    type SdToDdEncodable = types.WeakOpaque<ISdToDd, {
        readonly SdToDdEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a SdToDd. */
    class SdToDd {
        /**
         * Constructs a new SdToDd.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.SdToDd.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** SdToDd summary. */
        summary?: (d2d_history.Summary | null);
        /** SdToDd blobData. */
        blobData?: (common.BlobData | null);
        /** SdToDd data. */
        data?: (d2d_history.Data | null);
        /** SdToDd content. */
        content?: ("summary" | "blobData" | "data");
        /**
         * Encodes the specified SdToDd message. Does not implicitly {@link d2d_history.SdToDd.verify|verify} messages.
         * @param message SdToDd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.SdToDdEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a SdToDd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.SdToDd & d2d_history.SdToDd.$Shape} SdToDd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.SdToDd & d2d_history.SdToDd.$Shape;
    }
    namespace SdToDd {
        /** Properties of a SdToDd. */
        interface $Properties {
            /** SdToDd summary */
            summary?: (d2d_history.Summary | null);
            /** SdToDd blobData */
            blobData?: (common.BlobData | null);
            /** SdToDd data */
            data?: (d2d_history.Data | null);
            /** SdToDd content */
            content?: ("summary" | "blobData" | "data");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a SdToDd. */
        type $Shape = {
            summary?: d2d_history.Summary.$Shape | null;
            blobData?: common.BlobData.$Shape | null;
            data?: d2d_history.Data.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            content?: undefined;
            summary?: null;
            blobData?: null;
            data?: null;
        } | {
            content?: "summary";
            summary: d2d_history.Summary.$Shape;
            blobData?: null;
            data?: null;
        } | {
            content?: "blobData";
            summary?: null;
            blobData: common.BlobData.$Shape;
            data?: null;
        } | {
            content?: "data";
            summary?: null;
            blobData?: null;
            data: d2d_history.Data.$Shape;
        }));
    }
    /** MediaType enum. */
    enum MediaType {
        /** ALL value */
        ALL = 0
    }
    /**
     * Properties of a GetSummary.
     * @deprecated Use d2d_history.GetSummary.$Properties instead.
     */
    interface IGetSummary extends d2d_history.GetSummary.$Properties {
    }
    type GetSummaryEncodable = types.WeakOpaque<IGetSummary, {
        readonly GetSummaryEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a GetSummary. */
    class GetSummary {
        /**
         * Constructs a new GetSummary.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.GetSummary.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** GetSummary id. */
        id: number;
        /** GetSummary timespan. */
        timespan?: (common.Timespan | null);
        /** GetSummary media. */
        media: readonly d2d_history.MediaType[];
        /**
         * Encodes the specified GetSummary message. Does not implicitly {@link d2d_history.GetSummary.verify|verify} messages.
         * @param message GetSummary message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.GetSummaryEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a GetSummary message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.GetSummary & d2d_history.GetSummary.$Shape} GetSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.GetSummary & d2d_history.GetSummary.$Shape;
    }
    namespace GetSummary {
        /** Properties of a GetSummary. */
        interface $Properties {
            /** GetSummary id */
            id?: (number | null);
            /** GetSummary timespan */
            timespan?: (common.Timespan | null);
            /** GetSummary media */
            media?: (readonly d2d_history.MediaType[] | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a GetSummary. */
        type $Shape = d2d_history.GetSummary.$Properties;
    }
    /**
     * Properties of a Summary.
     * @deprecated Use d2d_history.Summary.$Properties instead.
     */
    interface ISummary extends d2d_history.Summary.$Properties {
    }
    type SummaryEncodable = types.WeakOpaque<ISummary, {
        readonly SummaryEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Summary. */
    class Summary {
        /**
         * Constructs a new Summary.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.Summary.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Summary id. */
        id: number;
        /** Summary messages. */
        messages: number;
        /** Summary size. */
        size: Long;
        /**
         * Encodes the specified Summary message. Does not implicitly {@link d2d_history.Summary.verify|verify} messages.
         * @param message Summary message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.SummaryEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Summary message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.Summary & d2d_history.Summary.$Shape} Summary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.Summary & d2d_history.Summary.$Shape;
    }
    namespace Summary {
        /** Properties of a Summary. */
        interface $Properties {
            /** Summary id */
            id?: (number | null);
            /** Summary messages */
            messages?: (number | null);
            /** Summary size */
            size?: (Long | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Summary. */
        type $Shape = d2d_history.Summary.$Properties;
    }
    /**
     * Properties of a BeginTransfer.
     * @deprecated Use d2d_history.BeginTransfer.$Properties instead.
     */
    interface IBeginTransfer extends d2d_history.BeginTransfer.$Properties {
    }
    type BeginTransferEncodable = types.WeakOpaque<IBeginTransfer, {
        readonly BeginTransferEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a BeginTransfer. */
    class BeginTransfer {
        /**
         * Constructs a new BeginTransfer.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.BeginTransfer.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** BeginTransfer id. */
        id: number;
        /**
         * Encodes the specified BeginTransfer message. Does not implicitly {@link d2d_history.BeginTransfer.verify|verify} messages.
         * @param message BeginTransfer message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.BeginTransferEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a BeginTransfer message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.BeginTransfer & d2d_history.BeginTransfer.$Shape} BeginTransfer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.BeginTransfer & d2d_history.BeginTransfer.$Shape;
    }
    namespace BeginTransfer {
        /** Properties of a BeginTransfer. */
        interface $Properties {
            /** BeginTransfer id */
            id?: (number | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a BeginTransfer. */
        type $Shape = d2d_history.BeginTransfer.$Properties;
    }
    /**
     * Properties of a Data.
     * @deprecated Use d2d_history.Data.$Properties instead.
     */
    interface IData extends d2d_history.Data.$Properties {
    }
    type DataEncodable = types.WeakOpaque<IData, {
        readonly DataEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Data. */
    class Data {
        /**
         * Constructs a new Data.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.Data.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Data messages. */
        messages: readonly d2d_history.PastMessage[];
        /** Data remaining. */
        remaining: Long;
        /**
         * Encodes the specified Data message. Does not implicitly {@link d2d_history.Data.verify|verify} messages.
         * @param message Data message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.DataEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Data message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.Data & d2d_history.Data.$Shape} Data
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.Data & d2d_history.Data.$Shape;
    }
    namespace Data {
        /** Properties of a Data. */
        interface $Properties {
            /** Data messages */
            messages?: (readonly d2d_history.PastMessage[] | null);
            /** Data remaining */
            remaining?: (Long | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Data. */
        type $Shape = {
            messages?: readonly d2d_history.PastMessage.$Shape[] | null;
            remaining?: Long | null;
            $unknowns?: readonly Uint8Array[];
        };
    }
    /**
     * Properties of a PastMessage.
     * @deprecated Use d2d_history.PastMessage.$Properties instead.
     */
    interface IPastMessage extends d2d_history.PastMessage.$Properties {
    }
    type PastMessageEncodable = types.WeakOpaque<IPastMessage, {
        readonly PastMessageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a PastMessage. */
    class PastMessage {
        /**
         * Constructs a new PastMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.PastMessage.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** PastMessage incoming. */
        incoming?: (d2d_history.PastIncomingMessage | null);
        /** PastMessage outgoing. */
        outgoing?: (d2d_history.PastOutgoingMessage | null);
        /** PastMessage message. */
        message?: ("incoming" | "outgoing");
        /**
         * Encodes the specified PastMessage message. Does not implicitly {@link d2d_history.PastMessage.verify|verify} messages.
         * @param message PastMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.PastMessageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a PastMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.PastMessage & d2d_history.PastMessage.$Shape} PastMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.PastMessage & d2d_history.PastMessage.$Shape;
    }
    namespace PastMessage {
        /** Properties of a PastMessage. */
        interface $Properties {
            /** PastMessage incoming */
            incoming?: (d2d_history.PastIncomingMessage | null);
            /** PastMessage outgoing */
            outgoing?: (d2d_history.PastOutgoingMessage | null);
            /** PastMessage message */
            message?: ("incoming" | "outgoing");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a PastMessage. */
        type $Shape = {
            incoming?: d2d_history.PastIncomingMessage.$Shape | null;
            outgoing?: d2d_history.PastOutgoingMessage.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            message?: undefined;
            incoming?: null;
            outgoing?: null;
        } | {
            message?: "incoming";
            incoming: d2d_history.PastIncomingMessage.$Shape;
            outgoing?: null;
        } | {
            message?: "outgoing";
            incoming?: null;
            outgoing: d2d_history.PastOutgoingMessage.$Shape;
        }));
    }
    /**
     * Properties of a Reaction.
     * @deprecated Use d2d_history.Reaction.$Properties instead.
     */
    interface IReaction extends d2d_history.Reaction.$Properties {
    }
    type ReactionEncodable = types.WeakOpaque<IReaction, {
        readonly ReactionEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Reaction. */
    class Reaction {
        /**
         * Constructs a new Reaction.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.Reaction.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Reaction at. */
        at: Long;
        /** Reaction type. */
        type: d2d_history.Reaction.Type;
        /**
         * Encodes the specified Reaction message. Does not implicitly {@link d2d_history.Reaction.verify|verify} messages.
         * @param message Reaction message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.ReactionEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Reaction message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.Reaction & d2d_history.Reaction.$Shape} Reaction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.Reaction & d2d_history.Reaction.$Shape;
    }
    namespace Reaction {
        /** Properties of a Reaction. */
        interface $Properties {
            /** Reaction at */
            at?: (Long | null);
            /** Reaction type */
            type?: (d2d_history.Reaction.Type | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Reaction. */
        type $Shape = d2d_history.Reaction.$Properties;
        /** Type enum. */
        enum Type {
            /** ACKNOWLEDGE value */
            ACKNOWLEDGE = 0,
            /** DECLINE value */
            DECLINE = 1
        }
    }
    /**
     * Properties of a PastOutgoingMessage.
     * @deprecated Use d2d_history.PastOutgoingMessage.$Properties instead.
     */
    interface IPastOutgoingMessage extends d2d_history.PastOutgoingMessage.$Properties {
    }
    type PastOutgoingMessageEncodable = types.WeakOpaque<IPastOutgoingMessage, {
        readonly PastOutgoingMessageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a PastOutgoingMessage. */
    class PastOutgoingMessage {
        /**
         * Constructs a new PastOutgoingMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.PastOutgoingMessage.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** PastOutgoingMessage message. */
        message?: (d2d.OutgoingMessage | null);
        /** PastOutgoingMessage sentAt. */
        sentAt: Long;
        /** PastOutgoingMessage readAt. */
        readAt?: (Long | null);
        /** PastOutgoingMessage lastReactionAt. */
        lastReactionAt?: (d2d_history.Reaction | null);
        /**
         * Encodes the specified PastOutgoingMessage message. Does not implicitly {@link d2d_history.PastOutgoingMessage.verify|verify} messages.
         * @param message PastOutgoingMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.PastOutgoingMessageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a PastOutgoingMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.PastOutgoingMessage & d2d_history.PastOutgoingMessage.$Shape} PastOutgoingMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.PastOutgoingMessage & d2d_history.PastOutgoingMessage.$Shape;
    }
    namespace PastOutgoingMessage {
        /** Properties of a PastOutgoingMessage. */
        interface $Properties {
            /** PastOutgoingMessage message */
            message?: (d2d.OutgoingMessage | null);
            /** PastOutgoingMessage sentAt */
            sentAt?: (Long | null);
            /** PastOutgoingMessage readAt */
            readAt?: (Long | null);
            /** PastOutgoingMessage lastReactionAt */
            lastReactionAt?: (d2d_history.Reaction | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a PastOutgoingMessage. */
        type $Shape = {
            message?: d2d.OutgoingMessage.$Shape | null;
            sentAt?: Long | null;
            readAt?: Long | null;
            lastReactionAt?: d2d_history.Reaction.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        };
    }
    /**
     * Properties of a PastIncomingMessage.
     * @deprecated Use d2d_history.PastIncomingMessage.$Properties instead.
     */
    interface IPastIncomingMessage extends d2d_history.PastIncomingMessage.$Properties {
    }
    type PastIncomingMessageEncodable = types.WeakOpaque<IPastIncomingMessage, {
        readonly PastIncomingMessageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a PastIncomingMessage. */
    class PastIncomingMessage {
        /**
         * Constructs a new PastIncomingMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_history.PastIncomingMessage.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** PastIncomingMessage message. */
        message?: (d2d.IncomingMessage | null);
        /** PastIncomingMessage receivedAt. */
        receivedAt: Long;
        /** PastIncomingMessage readAt. */
        readAt?: (Long | null);
        /** PastIncomingMessage lastReactionAt. */
        lastReactionAt?: (d2d_history.Reaction | null);
        /**
         * Encodes the specified PastIncomingMessage message. Does not implicitly {@link d2d_history.PastIncomingMessage.verify|verify} messages.
         * @param message PastIncomingMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_history.PastIncomingMessageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a PastIncomingMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_history.PastIncomingMessage & d2d_history.PastIncomingMessage.$Shape} PastIncomingMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_history.PastIncomingMessage & d2d_history.PastIncomingMessage.$Shape;
    }
    namespace PastIncomingMessage {
        /** Properties of a PastIncomingMessage. */
        interface $Properties {
            /** PastIncomingMessage message */
            message?: (d2d.IncomingMessage | null);
            /** PastIncomingMessage receivedAt */
            receivedAt?: (Long | null);
            /** PastIncomingMessage readAt */
            readAt?: (Long | null);
            /** PastIncomingMessage lastReactionAt */
            lastReactionAt?: (d2d_history.Reaction | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a PastIncomingMessage. */
        type $Shape = d2d_history.PastIncomingMessage.$Properties;
    }
}
/** Namespace d2d. */
export namespace d2d {
    /** ProtocolVersion enum. */
    enum ProtocolVersion {
        /** UNSPECIFIED value */
        UNSPECIFIED = 0,
        /** V0_1 value */
        V0_1 = 1,
        /** V0_2 value */
        V0_2 = 2,
        /** V0_3 value */
        V0_3 = 3
    }
    /**
     * Properties of a SharedDeviceData.
     * @deprecated Use d2d.SharedDeviceData.$Properties instead.
     */
    interface ISharedDeviceData extends d2d.SharedDeviceData.$Properties {
    }
    type SharedDeviceDataEncodable = types.WeakOpaque<ISharedDeviceData, {
        readonly SharedDeviceDataEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a SharedDeviceData. */
    class SharedDeviceData {
        /**
         * Constructs a new SharedDeviceData.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.SharedDeviceData.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** SharedDeviceData padding. */
        padding: Uint8Array;
        /** SharedDeviceData version. */
        version: number;
        /**
         * Encodes the specified SharedDeviceData message. Does not implicitly {@link d2d.SharedDeviceData.verify|verify} messages.
         * @param message SharedDeviceData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.SharedDeviceDataEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a SharedDeviceData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.SharedDeviceData & d2d.SharedDeviceData.$Shape} SharedDeviceData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.SharedDeviceData & d2d.SharedDeviceData.$Shape;
    }
    namespace SharedDeviceData {
        /** Properties of a SharedDeviceData. */
        interface $Properties {
            /** SharedDeviceData padding */
            padding?: (Uint8Array | null);
            /** SharedDeviceData version */
            version?: (number | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a SharedDeviceData. */
        type $Shape = d2d.SharedDeviceData.$Properties;
    }
    /**
     * Properties of a DeviceInfo.
     * @deprecated Use d2d.DeviceInfo.$Properties instead.
     */
    interface IDeviceInfo extends d2d.DeviceInfo.$Properties {
    }
    type DeviceInfoEncodable = types.WeakOpaque<IDeviceInfo, {
        readonly DeviceInfoEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DeviceInfo. */
    class DeviceInfo {
        /**
         * Constructs a new DeviceInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.DeviceInfo.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DeviceInfo padding. */
        padding: Uint8Array;
        /** DeviceInfo platform. */
        platform: d2d.DeviceInfo.Platform;
        /** DeviceInfo platformDetails. */
        platformDetails: string;
        /** DeviceInfo appVersion. */
        appVersion: string;
        /** DeviceInfo label. */
        label: string;
        /**
         * Encodes the specified DeviceInfo message. Does not implicitly {@link d2d.DeviceInfo.verify|verify} messages.
         * @param message DeviceInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.DeviceInfoEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DeviceInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.DeviceInfo & d2d.DeviceInfo.$Shape} DeviceInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.DeviceInfo & d2d.DeviceInfo.$Shape;
    }
    namespace DeviceInfo {
        /** Properties of a DeviceInfo. */
        interface $Properties {
            /** DeviceInfo padding */
            padding?: (Uint8Array | null);
            /** DeviceInfo platform */
            platform?: (d2d.DeviceInfo.Platform | null);
            /** DeviceInfo platformDetails */
            platformDetails?: (string | null);
            /** DeviceInfo appVersion */
            appVersion?: (string | null);
            /** DeviceInfo label */
            label?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a DeviceInfo. */
        type $Shape = d2d.DeviceInfo.$Properties;
        /** Platform enum. */
        enum Platform {
            /** UNSPECIFIED value */
            UNSPECIFIED = 0,
            /** ANDROID value */
            ANDROID = 1,
            /** IOS value */
            IOS = 2,
            /** DESKTOP value */
            DESKTOP = 3,
            /** WEB value */
            WEB = 4
        }
    }
    /**
     * Properties of a TransactionScope.
     * @deprecated Use d2d.TransactionScope.$Properties instead.
     */
    interface ITransactionScope extends d2d.TransactionScope.$Properties {
    }
    type TransactionScopeEncodable = types.WeakOpaque<ITransactionScope, {
        readonly TransactionScopeEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a TransactionScope. */
    class TransactionScope {
        /**
         * Constructs a new TransactionScope.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.TransactionScope.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** TransactionScope scope. */
        scope: d2d.TransactionScope.Scope;
        /**
         * Encodes the specified TransactionScope message. Does not implicitly {@link d2d.TransactionScope.verify|verify} messages.
         * @param message TransactionScope message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.TransactionScopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a TransactionScope message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.TransactionScope & d2d.TransactionScope.$Shape} TransactionScope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.TransactionScope & d2d.TransactionScope.$Shape;
    }
    namespace TransactionScope {
        /** Properties of a TransactionScope. */
        interface $Properties {
            /** TransactionScope scope */
            scope?: (d2d.TransactionScope.Scope | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a TransactionScope. */
        type $Shape = d2d.TransactionScope.$Properties;
        /** Scope enum. */
        enum Scope {
            /** USER_PROFILE_SYNC value */
            USER_PROFILE_SYNC = 0,
            /** CONTACT_SYNC value */
            CONTACT_SYNC = 1,
            /** GROUP_SYNC value */
            GROUP_SYNC = 2,
            /** DISTRIBUTION_LIST_SYNC value */
            DISTRIBUTION_LIST_SYNC = 3,
            /** SETTINGS_SYNC value */
            SETTINGS_SYNC = 4,
            /** MDM_PARAMETER_SYNC value */
            MDM_PARAMETER_SYNC = 5,
            /** NEW_DEVICE_SYNC value */
            NEW_DEVICE_SYNC = 6,
            /** DROP_DEVICE value */
            DROP_DEVICE = 7,
            /** WORK_SYNC_DELTA value */
            WORK_SYNC_DELTA = 8,
            /** O2O_CALL value */
            O2O_CALL = 9
        }
    }
    /**
     * Properties of an Envelope.
     * @deprecated Use d2d.Envelope.$Properties instead.
     */
    interface IEnvelope extends d2d.Envelope.$Properties {
    }
    type EnvelopeEncodable = types.WeakOpaque<IEnvelope, {
        readonly EnvelopeEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an Envelope. */
    class Envelope {
        /**
         * Constructs a new Envelope.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.Envelope.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Envelope padding. */
        padding: Uint8Array;
        /** Envelope deviceId. */
        deviceId: Long;
        /** Envelope protocolVersion. */
        protocolVersion: number;
        /** Envelope outgoingMessage. */
        outgoingMessage?: (d2d.OutgoingMessage | null);
        /** Envelope outgoingMessageUpdate. */
        outgoingMessageUpdate?: (d2d.OutgoingMessageUpdate | null);
        /** Envelope incomingMessage. */
        incomingMessage?: (d2d.IncomingMessage | null);
        /** Envelope incomingMessageUpdate. */
        incomingMessageUpdate?: (d2d.IncomingMessageUpdate | null);
        /** Envelope userProfileSync. */
        userProfileSync?: (d2d.UserProfileSync | null);
        /** Envelope contactSync. */
        contactSync?: (d2d.ContactSync | null);
        /** Envelope groupSync. */
        groupSync?: (d2d.GroupSync | null);
        /** Envelope distributionListSync. */
        distributionListSync?: (d2d.DistributionListSync | null);
        /** Envelope settingsSync. */
        settingsSync?: (d2d.SettingsSync | null);
        /** Envelope mdmParameterSync. */
        mdmParameterSync?: (d2d.MdmParameterSync | null);
        /** Envelope content. */
        content?: ("outgoingMessage" | "outgoingMessageUpdate" | "incomingMessage" | "incomingMessageUpdate" | "userProfileSync" | "contactSync" | "groupSync" | "distributionListSync" | "settingsSync" | "mdmParameterSync");
        /**
         * Encodes the specified Envelope message. Does not implicitly {@link d2d.Envelope.verify|verify} messages.
         * @param message Envelope message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.EnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an Envelope message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.Envelope & d2d.Envelope.$Shape} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.Envelope & d2d.Envelope.$Shape;
    }
    namespace Envelope {
        /** Properties of an Envelope. */
        interface $Properties {
            /** Envelope padding */
            padding?: (Uint8Array | null);
            /** Envelope deviceId */
            deviceId?: (Long | null);
            /** Envelope protocolVersion */
            protocolVersion?: (number | null);
            /** Envelope outgoingMessage */
            outgoingMessage?: (d2d.OutgoingMessage | null);
            /** Envelope outgoingMessageUpdate */
            outgoingMessageUpdate?: (d2d.OutgoingMessageUpdate | null);
            /** Envelope incomingMessage */
            incomingMessage?: (d2d.IncomingMessage | null);
            /** Envelope incomingMessageUpdate */
            incomingMessageUpdate?: (d2d.IncomingMessageUpdate | null);
            /** Envelope userProfileSync */
            userProfileSync?: (d2d.UserProfileSync | null);
            /** Envelope contactSync */
            contactSync?: (d2d.ContactSync | null);
            /** Envelope groupSync */
            groupSync?: (d2d.GroupSync | null);
            /** Envelope distributionListSync */
            distributionListSync?: (d2d.DistributionListSync | null);
            /** Envelope settingsSync */
            settingsSync?: (d2d.SettingsSync | null);
            /** Envelope mdmParameterSync */
            mdmParameterSync?: (d2d.MdmParameterSync | null);
            /** Envelope content */
            content?: ("outgoingMessage" | "outgoingMessageUpdate" | "incomingMessage" | "incomingMessageUpdate" | "userProfileSync" | "contactSync" | "groupSync" | "distributionListSync" | "settingsSync" | "mdmParameterSync");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of an Envelope. */
        type $Shape = {
            padding?: Uint8Array | null;
            deviceId?: Long | null;
            protocolVersion?: number | null;
            outgoingMessage?: d2d.OutgoingMessage.$Shape | null;
            outgoingMessageUpdate?: d2d.OutgoingMessageUpdate.$Shape | null;
            incomingMessage?: d2d.IncomingMessage.$Shape | null;
            incomingMessageUpdate?: d2d.IncomingMessageUpdate.$Shape | null;
            userProfileSync?: d2d.UserProfileSync.$Shape | null;
            contactSync?: d2d.ContactSync.$Shape | null;
            groupSync?: d2d.GroupSync.$Shape | null;
            distributionListSync?: d2d.DistributionListSync.$Shape | null;
            settingsSync?: d2d.SettingsSync.$Shape | null;
            mdmParameterSync?: d2d.MdmParameterSync.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            content?: undefined;
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync?: null;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "outgoingMessage";
            outgoingMessage: d2d.OutgoingMessage.$Shape;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync?: null;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "outgoingMessageUpdate";
            outgoingMessage?: null;
            outgoingMessageUpdate: d2d.OutgoingMessageUpdate.$Shape;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync?: null;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "incomingMessage";
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage: d2d.IncomingMessage.$Shape;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync?: null;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "incomingMessageUpdate";
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate: d2d.IncomingMessageUpdate.$Shape;
            userProfileSync?: null;
            contactSync?: null;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "userProfileSync";
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync: d2d.UserProfileSync.$Shape;
            contactSync?: null;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "contactSync";
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync: d2d.ContactSync.$Shape;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "groupSync";
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync?: null;
            groupSync: d2d.GroupSync.$Shape;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "distributionListSync";
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync?: null;
            groupSync?: null;
            distributionListSync: d2d.DistributionListSync.$Shape;
            settingsSync?: null;
            mdmParameterSync?: null;
        } | {
            content?: "settingsSync";
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync?: null;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync: d2d.SettingsSync.$Shape;
            mdmParameterSync?: null;
        } | {
            content?: "mdmParameterSync";
            outgoingMessage?: null;
            outgoingMessageUpdate?: null;
            incomingMessage?: null;
            incomingMessageUpdate?: null;
            userProfileSync?: null;
            contactSync?: null;
            groupSync?: null;
            distributionListSync?: null;
            settingsSync?: null;
            mdmParameterSync: d2d.MdmParameterSync.$Shape;
        }));
    }
    /**
     * Properties of a ConversationId.
     * @deprecated Use d2d.ConversationId.$Properties instead.
     */
    interface IConversationId extends d2d.ConversationId.$Properties {
    }
    type ConversationIdEncodable = types.WeakOpaque<IConversationId, {
        readonly ConversationIdEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ConversationId. */
    class ConversationId {
        /**
         * Constructs a new ConversationId.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.ConversationId.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** ConversationId contact. */
        contact?: (string | null);
        /** ConversationId distributionList. */
        distributionList?: (Long | null);
        /** ConversationId group. */
        group?: (common.GroupIdentity | null);
        /** ConversationId id. */
        id?: ("contact" | "distributionList" | "group");
        /**
         * Encodes the specified ConversationId message. Does not implicitly {@link d2d.ConversationId.verify|verify} messages.
         * @param message ConversationId message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.ConversationIdEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ConversationId message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.ConversationId & d2d.ConversationId.$Shape} ConversationId
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.ConversationId & d2d.ConversationId.$Shape;
    }
    namespace ConversationId {
        /** Properties of a ConversationId. */
        interface $Properties {
            /** ConversationId contact */
            contact?: (string | null);
            /** ConversationId distributionList */
            distributionList?: (Long | null);
            /** ConversationId group */
            group?: (common.GroupIdentity | null);
            /** ConversationId id */
            id?: ("contact" | "distributionList" | "group");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a ConversationId. */
        type $Shape = {
            contact?: string | null;
            distributionList?: Long | null;
            group?: common.GroupIdentity.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            id?: undefined;
            contact?: null;
            distributionList?: null;
            group?: null;
        } | {
            id?: "contact";
            contact: string;
            distributionList?: null;
            group?: null;
        } | {
            id?: "distributionList";
            contact?: null;
            distributionList: Long;
            group?: null;
        } | {
            id?: "group";
            contact?: null;
            distributionList?: null;
            group: common.GroupIdentity.$Shape;
        }));
    }
    /**
     * Properties of an OutgoingMessage.
     * @deprecated Use d2d.OutgoingMessage.$Properties instead.
     */
    interface IOutgoingMessage extends d2d.OutgoingMessage.$Properties {
    }
    type OutgoingMessageEncodable = types.WeakOpaque<IOutgoingMessage, {
        readonly OutgoingMessageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an OutgoingMessage. */
    class OutgoingMessage {
        /**
         * Constructs a new OutgoingMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.OutgoingMessage.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** OutgoingMessage conversation. */
        conversation?: (d2d.ConversationId | null);
        /** OutgoingMessage messageId. */
        messageId: Long;
        /** OutgoingMessage threadMessageId. */
        threadMessageId?: (Long | null);
        /** OutgoingMessage createdAt. */
        createdAt: Long;
        /** OutgoingMessage type. */
        type: common.CspE2eMessageType;
        /** OutgoingMessage body. */
        body: Uint8Array;
        /** OutgoingMessage nonces. */
        nonces: readonly Uint8Array[];
        /**
         * Encodes the specified OutgoingMessage message. Does not implicitly {@link d2d.OutgoingMessage.verify|verify} messages.
         * @param message OutgoingMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.OutgoingMessageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an OutgoingMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.OutgoingMessage & d2d.OutgoingMessage.$Shape} OutgoingMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.OutgoingMessage & d2d.OutgoingMessage.$Shape;
    }
    namespace OutgoingMessage {
        /** Properties of an OutgoingMessage. */
        interface $Properties {
            /** OutgoingMessage conversation */
            conversation?: (d2d.ConversationId | null);
            /** OutgoingMessage messageId */
            messageId?: (Long | null);
            /** OutgoingMessage threadMessageId */
            threadMessageId?: (Long | null);
            /** OutgoingMessage createdAt */
            createdAt?: (Long | null);
            /** OutgoingMessage type */
            type?: (common.CspE2eMessageType | null);
            /** OutgoingMessage body */
            body?: (Uint8Array | null);
            /** OutgoingMessage nonces */
            nonces?: (readonly Uint8Array[] | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an OutgoingMessage. */
        type $Shape = {
            conversation?: d2d.ConversationId.$Shape | null;
            messageId?: Long | null;
            threadMessageId?: Long | null;
            createdAt?: Long | null;
            type?: common.CspE2eMessageType | null;
            body?: Uint8Array | null;
            nonces?: readonly Uint8Array[] | null;
            $unknowns?: readonly Uint8Array[];
        };
    }
    /**
     * Properties of an OutgoingMessageUpdate.
     * @deprecated Use d2d.OutgoingMessageUpdate.$Properties instead.
     */
    interface IOutgoingMessageUpdate extends d2d.OutgoingMessageUpdate.$Properties {
    }
    type OutgoingMessageUpdateEncodable = types.WeakOpaque<IOutgoingMessageUpdate, {
        readonly OutgoingMessageUpdateEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an OutgoingMessageUpdate. */
    class OutgoingMessageUpdate {
        /**
         * Constructs a new OutgoingMessageUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.OutgoingMessageUpdate.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** OutgoingMessageUpdate updates. */
        updates: readonly d2d.OutgoingMessageUpdate.Update[];
        /**
         * Encodes the specified OutgoingMessageUpdate message. Does not implicitly {@link d2d.OutgoingMessageUpdate.verify|verify} messages.
         * @param message OutgoingMessageUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.OutgoingMessageUpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an OutgoingMessageUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.OutgoingMessageUpdate & d2d.OutgoingMessageUpdate.$Shape} OutgoingMessageUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.OutgoingMessageUpdate & d2d.OutgoingMessageUpdate.$Shape;
    }
    namespace OutgoingMessageUpdate {
        /** Properties of an OutgoingMessageUpdate. */
        interface $Properties {
            /** OutgoingMessageUpdate updates */
            updates?: (readonly d2d.OutgoingMessageUpdate.Update[] | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an OutgoingMessageUpdate. */
        type $Shape = {
            updates?: readonly d2d.OutgoingMessageUpdate.Update.$Shape[] | null;
            $unknowns?: readonly Uint8Array[];
        };
        /**
         * Properties of a Sent.
         * @deprecated Use d2d.OutgoingMessageUpdate.Sent.$Properties instead.
         */
        interface ISent extends d2d.OutgoingMessageUpdate.Sent.$Properties {
        }
        type SentEncodable = types.WeakOpaque<ISent, {
            readonly SentEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Sent. */
        class Sent {
            /**
             * Constructs a new Sent.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.OutgoingMessageUpdate.Sent.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /**
             * Encodes the specified Sent message. Does not implicitly {@link d2d.OutgoingMessageUpdate.Sent.verify|verify} messages.
             * @param message Sent message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.OutgoingMessageUpdate.SentEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Sent message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.OutgoingMessageUpdate.Sent & d2d.OutgoingMessageUpdate.Sent.$Shape} Sent
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.OutgoingMessageUpdate.Sent & d2d.OutgoingMessageUpdate.Sent.$Shape;
        }
        namespace Sent {
            /** Properties of a Sent. */
            interface $Properties {
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Sent. */
            type $Shape = d2d.OutgoingMessageUpdate.Sent.$Properties;
        }
        /**
         * Properties of an Update.
         * @deprecated Use d2d.OutgoingMessageUpdate.Update.$Properties instead.
         */
        interface IUpdate extends d2d.OutgoingMessageUpdate.Update.$Properties {
        }
        type UpdateEncodable = types.WeakOpaque<IUpdate, {
            readonly UpdateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Update. */
        class Update {
            /**
             * Constructs a new Update.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.OutgoingMessageUpdate.Update.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Update conversation. */
            conversation?: (d2d.ConversationId | null);
            /** Update messageId. */
            messageId: Long;
            /** Update sent. */
            sent?: (d2d.OutgoingMessageUpdate.Sent | null);
            /** Update update. */
            update?: "sent";
            /**
             * Encodes the specified Update message. Does not implicitly {@link d2d.OutgoingMessageUpdate.Update.verify|verify} messages.
             * @param message Update message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.OutgoingMessageUpdate.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Update message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.OutgoingMessageUpdate.Update & d2d.OutgoingMessageUpdate.Update.$Shape} Update
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.OutgoingMessageUpdate.Update & d2d.OutgoingMessageUpdate.Update.$Shape;
        }
        namespace Update {
            /** Properties of an Update. */
            interface $Properties {
                /** Update conversation */
                conversation?: (d2d.ConversationId | null);
                /** Update messageId */
                messageId?: (Long | null);
                /** Update sent */
                sent?: (d2d.OutgoingMessageUpdate.Sent | null);
                /** Update update */
                update?: "sent";
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of an Update. */
            type $Shape = {
                conversation?: d2d.ConversationId.$Shape | null;
                messageId?: Long | null;
                sent?: d2d.OutgoingMessageUpdate.Sent.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                update?: undefined;
                sent?: null;
            } | {
                update?: "sent";
                sent: d2d.OutgoingMessageUpdate.Sent.$Shape;
            }));
        }
    }
    /**
     * Properties of an IncomingMessage.
     * @deprecated Use d2d.IncomingMessage.$Properties instead.
     */
    interface IIncomingMessage extends d2d.IncomingMessage.$Properties {
    }
    type IncomingMessageEncodable = types.WeakOpaque<IIncomingMessage, {
        readonly IncomingMessageEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an IncomingMessage. */
    class IncomingMessage {
        /**
         * Constructs a new IncomingMessage.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.IncomingMessage.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** IncomingMessage senderIdentity. */
        senderIdentity: string;
        /** IncomingMessage messageId. */
        messageId: Long;
        /** IncomingMessage createdAt. */
        createdAt: Long;
        /** IncomingMessage type. */
        type: common.CspE2eMessageType;
        /** IncomingMessage body. */
        body: Uint8Array;
        /** IncomingMessage nonce. */
        nonce: Uint8Array;
        /**
         * Encodes the specified IncomingMessage message. Does not implicitly {@link d2d.IncomingMessage.verify|verify} messages.
         * @param message IncomingMessage message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.IncomingMessageEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an IncomingMessage message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.IncomingMessage & d2d.IncomingMessage.$Shape} IncomingMessage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.IncomingMessage & d2d.IncomingMessage.$Shape;
    }
    namespace IncomingMessage {
        /** Properties of an IncomingMessage. */
        interface $Properties {
            /** IncomingMessage senderIdentity */
            senderIdentity?: (string | null);
            /** IncomingMessage messageId */
            messageId?: (Long | null);
            /** IncomingMessage createdAt */
            createdAt?: (Long | null);
            /** IncomingMessage type */
            type?: (common.CspE2eMessageType | null);
            /** IncomingMessage body */
            body?: (Uint8Array | null);
            /** IncomingMessage nonce */
            nonce?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an IncomingMessage. */
        type $Shape = d2d.IncomingMessage.$Properties;
    }
    /**
     * Properties of an IncomingMessageUpdate.
     * @deprecated Use d2d.IncomingMessageUpdate.$Properties instead.
     */
    interface IIncomingMessageUpdate extends d2d.IncomingMessageUpdate.$Properties {
    }
    type IncomingMessageUpdateEncodable = types.WeakOpaque<IIncomingMessageUpdate, {
        readonly IncomingMessageUpdateEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an IncomingMessageUpdate. */
    class IncomingMessageUpdate {
        /**
         * Constructs a new IncomingMessageUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.IncomingMessageUpdate.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** IncomingMessageUpdate updates. */
        updates: readonly d2d.IncomingMessageUpdate.Update[];
        /**
         * Encodes the specified IncomingMessageUpdate message. Does not implicitly {@link d2d.IncomingMessageUpdate.verify|verify} messages.
         * @param message IncomingMessageUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.IncomingMessageUpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an IncomingMessageUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.IncomingMessageUpdate & d2d.IncomingMessageUpdate.$Shape} IncomingMessageUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.IncomingMessageUpdate & d2d.IncomingMessageUpdate.$Shape;
    }
    namespace IncomingMessageUpdate {
        /** Properties of an IncomingMessageUpdate. */
        interface $Properties {
            /** IncomingMessageUpdate updates */
            updates?: (readonly d2d.IncomingMessageUpdate.Update[] | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an IncomingMessageUpdate. */
        type $Shape = {
            updates?: readonly d2d.IncomingMessageUpdate.Update.$Shape[] | null;
            $unknowns?: readonly Uint8Array[];
        };
        /**
         * Properties of a Read.
         * @deprecated Use d2d.IncomingMessageUpdate.Read.$Properties instead.
         */
        interface IRead extends d2d.IncomingMessageUpdate.Read.$Properties {
        }
        type ReadEncodable = types.WeakOpaque<IRead, {
            readonly ReadEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Read. */
        class Read {
            /**
             * Constructs a new Read.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.IncomingMessageUpdate.Read.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Read at. */
            at: Long;
            /**
             * Encodes the specified Read message. Does not implicitly {@link d2d.IncomingMessageUpdate.Read.verify|verify} messages.
             * @param message Read message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.IncomingMessageUpdate.ReadEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Read message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.IncomingMessageUpdate.Read & d2d.IncomingMessageUpdate.Read.$Shape} Read
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.IncomingMessageUpdate.Read & d2d.IncomingMessageUpdate.Read.$Shape;
        }
        namespace Read {
            /** Properties of a Read. */
            interface $Properties {
                /** Read at */
                at?: (Long | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Read. */
            type $Shape = d2d.IncomingMessageUpdate.Read.$Properties;
        }
        /**
         * Properties of an Update.
         * @deprecated Use d2d.IncomingMessageUpdate.Update.$Properties instead.
         */
        interface IUpdate extends d2d.IncomingMessageUpdate.Update.$Properties {
        }
        type UpdateEncodable = types.WeakOpaque<IUpdate, {
            readonly UpdateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Update. */
        class Update {
            /**
             * Constructs a new Update.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.IncomingMessageUpdate.Update.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Update conversation. */
            conversation?: (d2d.ConversationId | null);
            /** Update messageId. */
            messageId: Long;
            /** Update read. */
            read?: (d2d.IncomingMessageUpdate.Read | null);
            /** Update update. */
            update?: "read";
            /**
             * Encodes the specified Update message. Does not implicitly {@link d2d.IncomingMessageUpdate.Update.verify|verify} messages.
             * @param message Update message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.IncomingMessageUpdate.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Update message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.IncomingMessageUpdate.Update & d2d.IncomingMessageUpdate.Update.$Shape} Update
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.IncomingMessageUpdate.Update & d2d.IncomingMessageUpdate.Update.$Shape;
        }
        namespace Update {
            /** Properties of an Update. */
            interface $Properties {
                /** Update conversation */
                conversation?: (d2d.ConversationId | null);
                /** Update messageId */
                messageId?: (Long | null);
                /** Update read */
                read?: (d2d.IncomingMessageUpdate.Read | null);
                /** Update update */
                update?: "read";
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of an Update. */
            type $Shape = {
                conversation?: d2d.ConversationId.$Shape | null;
                messageId?: Long | null;
                read?: d2d.IncomingMessageUpdate.Read.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                update?: undefined;
                read?: null;
            } | {
                update?: "read";
                read: d2d.IncomingMessageUpdate.Read.$Shape;
            }));
        }
    }
    /**
     * Properties of a UserProfileSync.
     * @deprecated Use d2d.UserProfileSync.$Properties instead.
     */
    interface IUserProfileSync extends d2d.UserProfileSync.$Properties {
    }
    type UserProfileSyncEncodable = types.WeakOpaque<IUserProfileSync, {
        readonly UserProfileSyncEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a UserProfileSync. */
    class UserProfileSync {
        /**
         * Constructs a new UserProfileSync.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.UserProfileSync.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** UserProfileSync update. */
        update?: (d2d.UserProfileSync.Update | null);
        /** UserProfileSync action. */
        action?: "update";
        /**
         * Encodes the specified UserProfileSync message. Does not implicitly {@link d2d.UserProfileSync.verify|verify} messages.
         * @param message UserProfileSync message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.UserProfileSyncEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a UserProfileSync message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.UserProfileSync & d2d.UserProfileSync.$Shape} UserProfileSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.UserProfileSync & d2d.UserProfileSync.$Shape;
    }
    namespace UserProfileSync {
        /** Properties of a UserProfileSync. */
        interface $Properties {
            /** UserProfileSync update */
            update?: (d2d.UserProfileSync.Update | null);
            /** UserProfileSync action */
            action?: "update";
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a UserProfileSync. */
        type $Shape = {
            update?: d2d.UserProfileSync.Update.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            action?: undefined;
            update?: null;
        } | {
            action?: "update";
            update: d2d.UserProfileSync.Update.$Shape;
        }));
        /**
         * Properties of an Update.
         * @deprecated Use d2d.UserProfileSync.Update.$Properties instead.
         */
        interface IUpdate extends d2d.UserProfileSync.Update.$Properties {
        }
        type UpdateEncodable = types.WeakOpaque<IUpdate, {
            readonly UpdateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Update. */
        class Update {
            /**
             * Constructs a new Update.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.UserProfileSync.Update.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Update userProfile. */
            userProfile?: (d2d_sync.UserProfile | null);
            /**
             * Encodes the specified Update message. Does not implicitly {@link d2d.UserProfileSync.Update.verify|verify} messages.
             * @param message Update message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.UserProfileSync.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Update message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.UserProfileSync.Update & d2d.UserProfileSync.Update.$Shape} Update
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.UserProfileSync.Update & d2d.UserProfileSync.Update.$Shape;
        }
        namespace Update {
            /** Properties of an Update. */
            interface $Properties {
                /** Update userProfile */
                userProfile?: (d2d_sync.UserProfile | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an Update. */
            type $Shape = {
                userProfile?: d2d_sync.UserProfile.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            };
        }
    }
    /**
     * Properties of a ContactSync.
     * @deprecated Use d2d.ContactSync.$Properties instead.
     */
    interface IContactSync extends d2d.ContactSync.$Properties {
    }
    type ContactSyncEncodable = types.WeakOpaque<IContactSync, {
        readonly ContactSyncEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ContactSync. */
    class ContactSync {
        /**
         * Constructs a new ContactSync.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.ContactSync.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** ContactSync create. */
        create?: (d2d.ContactSync.Create | null);
        /** ContactSync update. */
        update?: (d2d.ContactSync.Update | null);
        /** ContactSync action. */
        action?: ("create" | "update");
        /**
         * Encodes the specified ContactSync message. Does not implicitly {@link d2d.ContactSync.verify|verify} messages.
         * @param message ContactSync message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.ContactSyncEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ContactSync message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.ContactSync & d2d.ContactSync.$Shape} ContactSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.ContactSync & d2d.ContactSync.$Shape;
    }
    namespace ContactSync {
        /** Properties of a ContactSync. */
        interface $Properties {
            /** ContactSync create */
            create?: (d2d.ContactSync.Create | null);
            /** ContactSync update */
            update?: (d2d.ContactSync.Update | null);
            /** ContactSync action */
            action?: ("create" | "update");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a ContactSync. */
        type $Shape = {
            create?: d2d.ContactSync.Create.$Shape | null;
            update?: d2d.ContactSync.Update.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            action?: undefined;
            create?: null;
            update?: null;
        } | {
            action?: "create";
            create: d2d.ContactSync.Create.$Shape;
            update?: null;
        } | {
            action?: "update";
            create?: null;
            update: d2d.ContactSync.Update.$Shape;
        }));
        /**
         * Properties of a Create.
         * @deprecated Use d2d.ContactSync.Create.$Properties instead.
         */
        interface ICreate extends d2d.ContactSync.Create.$Properties {
        }
        type CreateEncodable = types.WeakOpaque<ICreate, {
            readonly CreateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Create. */
        class Create {
            /**
             * Constructs a new Create.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.ContactSync.Create.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Create contact. */
            contact?: (d2d_sync.Contact | null);
            /**
             * Encodes the specified Create message. Does not implicitly {@link d2d.ContactSync.Create.verify|verify} messages.
             * @param message Create message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.ContactSync.CreateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Create message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.ContactSync.Create & d2d.ContactSync.Create.$Shape} Create
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.ContactSync.Create & d2d.ContactSync.Create.$Shape;
        }
        namespace Create {
            /** Properties of a Create. */
            interface $Properties {
                /** Create contact */
                contact?: (d2d_sync.Contact | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Create. */
            type $Shape = {
                contact?: d2d_sync.Contact.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            };
        }
        /**
         * Properties of an Update.
         * @deprecated Use d2d.ContactSync.Update.$Properties instead.
         */
        interface IUpdate extends d2d.ContactSync.Update.$Properties {
        }
        type UpdateEncodable = types.WeakOpaque<IUpdate, {
            readonly UpdateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Update. */
        class Update {
            /**
             * Constructs a new Update.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.ContactSync.Update.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Update contact. */
            contact?: (d2d_sync.Contact | null);
            /**
             * Encodes the specified Update message. Does not implicitly {@link d2d.ContactSync.Update.verify|verify} messages.
             * @param message Update message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.ContactSync.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Update message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.ContactSync.Update & d2d.ContactSync.Update.$Shape} Update
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.ContactSync.Update & d2d.ContactSync.Update.$Shape;
        }
        namespace Update {
            /** Properties of an Update. */
            interface $Properties {
                /** Update contact */
                contact?: (d2d_sync.Contact | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an Update. */
            type $Shape = {
                contact?: d2d_sync.Contact.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            };
        }
    }
    /**
     * Properties of a GroupSync.
     * @deprecated Use d2d.GroupSync.$Properties instead.
     */
    interface IGroupSync extends d2d.GroupSync.$Properties {
    }
    type GroupSyncEncodable = types.WeakOpaque<IGroupSync, {
        readonly GroupSyncEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a GroupSync. */
    class GroupSync {
        /**
         * Constructs a new GroupSync.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.GroupSync.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** GroupSync create. */
        create?: (d2d.GroupSync.Create | null);
        /** GroupSync update. */
        update?: (d2d.GroupSync.Update | null);
        /** GroupSync delete. */
        delete?: (d2d.GroupSync.Delete | null);
        /** GroupSync action. */
        action?: ("create" | "update" | "delete");
        /**
         * Encodes the specified GroupSync message. Does not implicitly {@link d2d.GroupSync.verify|verify} messages.
         * @param message GroupSync message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.GroupSyncEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a GroupSync message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.GroupSync & d2d.GroupSync.$Shape} GroupSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.GroupSync & d2d.GroupSync.$Shape;
    }
    namespace GroupSync {
        /** Properties of a GroupSync. */
        interface $Properties {
            /** GroupSync create */
            create?: (d2d.GroupSync.Create | null);
            /** GroupSync update */
            update?: (d2d.GroupSync.Update | null);
            /** GroupSync delete */
            "delete"?: (d2d.GroupSync.Delete | null);
            /** GroupSync action */
            action?: ("create" | "update" | "delete");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a GroupSync. */
        type $Shape = {
            create?: d2d.GroupSync.Create.$Shape | null;
            update?: d2d.GroupSync.Update.$Shape | null;
            "delete"?: d2d.GroupSync.Delete.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            action?: undefined;
            create?: null;
            update?: null;
            "delete"?: null;
        } | {
            action?: "create";
            create: d2d.GroupSync.Create.$Shape;
            update?: null;
            "delete"?: null;
        } | {
            action?: "update";
            create?: null;
            update: d2d.GroupSync.Update.$Shape;
            "delete"?: null;
        } | {
            action?: "delete";
            create?: null;
            update?: null;
            "delete": d2d.GroupSync.Delete.$Shape;
        }));
        /**
         * Properties of a Create.
         * @deprecated Use d2d.GroupSync.Create.$Properties instead.
         */
        interface ICreate extends d2d.GroupSync.Create.$Properties {
        }
        type CreateEncodable = types.WeakOpaque<ICreate, {
            readonly CreateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Create. */
        class Create {
            /**
             * Constructs a new Create.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.GroupSync.Create.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Create group. */
            group?: (d2d_sync.Group | null);
            /**
             * Encodes the specified Create message. Does not implicitly {@link d2d.GroupSync.Create.verify|verify} messages.
             * @param message Create message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.GroupSync.CreateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Create message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.GroupSync.Create & d2d.GroupSync.Create.$Shape} Create
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.GroupSync.Create & d2d.GroupSync.Create.$Shape;
        }
        namespace Create {
            /** Properties of a Create. */
            interface $Properties {
                /** Create group */
                group?: (d2d_sync.Group | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Create. */
            type $Shape = {
                group?: d2d_sync.Group.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            };
        }
        /**
         * Properties of an Update.
         * @deprecated Use d2d.GroupSync.Update.$Properties instead.
         */
        interface IUpdate extends d2d.GroupSync.Update.$Properties {
        }
        type UpdateEncodable = types.WeakOpaque<IUpdate, {
            readonly UpdateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Update. */
        class Update {
            /**
             * Constructs a new Update.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.GroupSync.Update.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Update group. */
            group?: (d2d_sync.Group | null);
            /** Update memberStateChanges. */
            memberStateChanges: {
                [k: string]: d2d.GroupSync.Update.MemberStateChange;
            };
            /**
             * Encodes the specified Update message. Does not implicitly {@link d2d.GroupSync.Update.verify|verify} messages.
             * @param message Update message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.GroupSync.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Update message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.GroupSync.Update & d2d.GroupSync.Update.$Shape} Update
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.GroupSync.Update & d2d.GroupSync.Update.$Shape;
        }
        namespace Update {
            /** Properties of an Update. */
            interface $Properties {
                /** Update group */
                group?: (d2d_sync.Group | null);
                /** Update memberStateChanges */
                memberStateChanges?: ({
                    [k: string]: d2d.GroupSync.Update.MemberStateChange;
                } | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an Update. */
            type $Shape = {
                group?: d2d_sync.Group.$Shape | null;
                memberStateChanges?: {
                    [k: string]: d2d.GroupSync.Update.MemberStateChange;
                } | null;
                $unknowns?: readonly Uint8Array[];
            };
            /** MemberStateChange enum. */
            enum MemberStateChange {
                /** ADDED value */
                ADDED = 0,
                /** KICKED value */
                KICKED = 1,
                /** LEFT value */
                LEFT = 2
            }
        }
        /**
         * Properties of a Delete.
         * @deprecated Use d2d.GroupSync.Delete.$Properties instead.
         */
        interface IDelete extends d2d.GroupSync.Delete.$Properties {
        }
        type DeleteEncodable = types.WeakOpaque<IDelete, {
            readonly DeleteEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Delete. */
        class Delete {
            /**
             * Constructs a new Delete.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.GroupSync.Delete.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Delete groupIdentity. */
            groupIdentity?: (common.GroupIdentity | null);
            /**
             * Encodes the specified Delete message. Does not implicitly {@link d2d.GroupSync.Delete.verify|verify} messages.
             * @param message Delete message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.GroupSync.DeleteEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Delete message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.GroupSync.Delete & d2d.GroupSync.Delete.$Shape} Delete
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.GroupSync.Delete & d2d.GroupSync.Delete.$Shape;
        }
        namespace Delete {
            /** Properties of a Delete. */
            interface $Properties {
                /** Delete groupIdentity */
                groupIdentity?: (common.GroupIdentity | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Delete. */
            type $Shape = d2d.GroupSync.Delete.$Properties;
        }
    }
    /**
     * Properties of a DistributionListSync.
     * @deprecated Use d2d.DistributionListSync.$Properties instead.
     */
    interface IDistributionListSync extends d2d.DistributionListSync.$Properties {
    }
    type DistributionListSyncEncodable = types.WeakOpaque<IDistributionListSync, {
        readonly DistributionListSyncEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DistributionListSync. */
    class DistributionListSync {
        /**
         * Constructs a new DistributionListSync.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.DistributionListSync.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DistributionListSync create. */
        create?: (d2d.DistributionListSync.Create | null);
        /** DistributionListSync update. */
        update?: (d2d.DistributionListSync.Update | null);
        /** DistributionListSync delete. */
        delete?: (d2d.DistributionListSync.Delete | null);
        /** DistributionListSync action. */
        action?: ("create" | "update" | "delete");
        /**
         * Encodes the specified DistributionListSync message. Does not implicitly {@link d2d.DistributionListSync.verify|verify} messages.
         * @param message DistributionListSync message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.DistributionListSyncEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DistributionListSync message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.DistributionListSync & d2d.DistributionListSync.$Shape} DistributionListSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.DistributionListSync & d2d.DistributionListSync.$Shape;
    }
    namespace DistributionListSync {
        /** Properties of a DistributionListSync. */
        interface $Properties {
            /** DistributionListSync create */
            create?: (d2d.DistributionListSync.Create | null);
            /** DistributionListSync update */
            update?: (d2d.DistributionListSync.Update | null);
            /** DistributionListSync delete */
            "delete"?: (d2d.DistributionListSync.Delete | null);
            /** DistributionListSync action */
            action?: ("create" | "update" | "delete");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a DistributionListSync. */
        type $Shape = {
            create?: d2d.DistributionListSync.Create.$Shape | null;
            update?: d2d.DistributionListSync.Update.$Shape | null;
            "delete"?: d2d.DistributionListSync.Delete.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            action?: undefined;
            create?: null;
            update?: null;
            "delete"?: null;
        } | {
            action?: "create";
            create: d2d.DistributionListSync.Create.$Shape;
            update?: null;
            "delete"?: null;
        } | {
            action?: "update";
            create?: null;
            update: d2d.DistributionListSync.Update.$Shape;
            "delete"?: null;
        } | {
            action?: "delete";
            create?: null;
            update?: null;
            "delete": d2d.DistributionListSync.Delete.$Shape;
        }));
        /**
         * Properties of a Create.
         * @deprecated Use d2d.DistributionListSync.Create.$Properties instead.
         */
        interface ICreate extends d2d.DistributionListSync.Create.$Properties {
        }
        type CreateEncodable = types.WeakOpaque<ICreate, {
            readonly CreateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Create. */
        class Create {
            /**
             * Constructs a new Create.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.DistributionListSync.Create.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Create distributionList. */
            distributionList?: (d2d_sync.DistributionList | null);
            /**
             * Encodes the specified Create message. Does not implicitly {@link d2d.DistributionListSync.Create.verify|verify} messages.
             * @param message Create message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.DistributionListSync.CreateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Create message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.DistributionListSync.Create & d2d.DistributionListSync.Create.$Shape} Create
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.DistributionListSync.Create & d2d.DistributionListSync.Create.$Shape;
        }
        namespace Create {
            /** Properties of a Create. */
            interface $Properties {
                /** Create distributionList */
                distributionList?: (d2d_sync.DistributionList | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Create. */
            type $Shape = d2d.DistributionListSync.Create.$Properties;
        }
        /**
         * Properties of an Update.
         * @deprecated Use d2d.DistributionListSync.Update.$Properties instead.
         */
        interface IUpdate extends d2d.DistributionListSync.Update.$Properties {
        }
        type UpdateEncodable = types.WeakOpaque<IUpdate, {
            readonly UpdateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Update. */
        class Update {
            /**
             * Constructs a new Update.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.DistributionListSync.Update.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Update distributionList. */
            distributionList?: (d2d_sync.DistributionList | null);
            /**
             * Encodes the specified Update message. Does not implicitly {@link d2d.DistributionListSync.Update.verify|verify} messages.
             * @param message Update message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.DistributionListSync.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Update message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.DistributionListSync.Update & d2d.DistributionListSync.Update.$Shape} Update
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.DistributionListSync.Update & d2d.DistributionListSync.Update.$Shape;
        }
        namespace Update {
            /** Properties of an Update. */
            interface $Properties {
                /** Update distributionList */
                distributionList?: (d2d_sync.DistributionList | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an Update. */
            type $Shape = d2d.DistributionListSync.Update.$Properties;
        }
        /**
         * Properties of a Delete.
         * @deprecated Use d2d.DistributionListSync.Delete.$Properties instead.
         */
        interface IDelete extends d2d.DistributionListSync.Delete.$Properties {
        }
        type DeleteEncodable = types.WeakOpaque<IDelete, {
            readonly DeleteEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Delete. */
        class Delete {
            /**
             * Constructs a new Delete.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.DistributionListSync.Delete.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Delete distributionListId. */
            distributionListId: Long;
            /**
             * Encodes the specified Delete message. Does not implicitly {@link d2d.DistributionListSync.Delete.verify|verify} messages.
             * @param message Delete message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.DistributionListSync.DeleteEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Delete message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.DistributionListSync.Delete & d2d.DistributionListSync.Delete.$Shape} Delete
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.DistributionListSync.Delete & d2d.DistributionListSync.Delete.$Shape;
        }
        namespace Delete {
            /** Properties of a Delete. */
            interface $Properties {
                /** Delete distributionListId */
                distributionListId?: (Long | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a Delete. */
            type $Shape = d2d.DistributionListSync.Delete.$Properties;
        }
    }
    /**
     * Properties of a SettingsSync.
     * @deprecated Use d2d.SettingsSync.$Properties instead.
     */
    interface ISettingsSync extends d2d.SettingsSync.$Properties {
    }
    type SettingsSyncEncodable = types.WeakOpaque<ISettingsSync, {
        readonly SettingsSyncEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a SettingsSync. */
    class SettingsSync {
        /**
         * Constructs a new SettingsSync.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.SettingsSync.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** SettingsSync update. */
        update?: (d2d.SettingsSync.Update | null);
        /** SettingsSync action. */
        action?: "update";
        /**
         * Encodes the specified SettingsSync message. Does not implicitly {@link d2d.SettingsSync.verify|verify} messages.
         * @param message SettingsSync message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.SettingsSyncEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a SettingsSync message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.SettingsSync & d2d.SettingsSync.$Shape} SettingsSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.SettingsSync & d2d.SettingsSync.$Shape;
    }
    namespace SettingsSync {
        /** Properties of a SettingsSync. */
        interface $Properties {
            /** SettingsSync update */
            update?: (d2d.SettingsSync.Update | null);
            /** SettingsSync action */
            action?: "update";
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a SettingsSync. */
        type $Shape = {
            update?: d2d.SettingsSync.Update.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            action?: undefined;
            update?: null;
        } | {
            action?: "update";
            update: d2d.SettingsSync.Update.$Shape;
        }));
        /**
         * Properties of an Update.
         * @deprecated Use d2d.SettingsSync.Update.$Properties instead.
         */
        interface IUpdate extends d2d.SettingsSync.Update.$Properties {
        }
        type UpdateEncodable = types.WeakOpaque<IUpdate, {
            readonly UpdateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Update. */
        class Update {
            /**
             * Constructs a new Update.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.SettingsSync.Update.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Update settings. */
            settings?: (d2d_sync.Settings | null);
            /**
             * Encodes the specified Update message. Does not implicitly {@link d2d.SettingsSync.Update.verify|verify} messages.
             * @param message Update message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.SettingsSync.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Update message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.SettingsSync.Update & d2d.SettingsSync.Update.$Shape} Update
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.SettingsSync.Update & d2d.SettingsSync.Update.$Shape;
        }
        namespace Update {
            /** Properties of an Update. */
            interface $Properties {
                /** Update settings */
                settings?: (d2d_sync.Settings | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an Update. */
            type $Shape = d2d.SettingsSync.Update.$Properties;
        }
    }
    /**
     * Properties of a MdmParameterSync.
     * @deprecated Use d2d.MdmParameterSync.$Properties instead.
     */
    interface IMdmParameterSync extends d2d.MdmParameterSync.$Properties {
    }
    type MdmParameterSyncEncodable = types.WeakOpaque<IMdmParameterSync, {
        readonly MdmParameterSyncEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a MdmParameterSync. */
    class MdmParameterSync {
        /**
         * Constructs a new MdmParameterSync.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d.MdmParameterSync.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** MdmParameterSync update. */
        update?: (d2d.MdmParameterSync.Update | null);
        /** MdmParameterSync action. */
        action?: "update";
        /**
         * Encodes the specified MdmParameterSync message. Does not implicitly {@link d2d.MdmParameterSync.verify|verify} messages.
         * @param message MdmParameterSync message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d.MdmParameterSyncEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a MdmParameterSync message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d.MdmParameterSync & d2d.MdmParameterSync.$Shape} MdmParameterSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.MdmParameterSync & d2d.MdmParameterSync.$Shape;
    }
    namespace MdmParameterSync {
        /** Properties of a MdmParameterSync. */
        interface $Properties {
            /** MdmParameterSync update */
            update?: (d2d.MdmParameterSync.Update | null);
            /** MdmParameterSync action */
            action?: "update";
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a MdmParameterSync. */
        type $Shape = {
            update?: d2d.MdmParameterSync.Update.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            action?: undefined;
            update?: null;
        } | {
            action?: "update";
            update: d2d.MdmParameterSync.Update.$Shape;
        }));
        /**
         * Properties of an Update.
         * @deprecated Use d2d.MdmParameterSync.Update.$Properties instead.
         */
        interface IUpdate extends d2d.MdmParameterSync.Update.$Properties {
        }
        type UpdateEncodable = types.WeakOpaque<IUpdate, {
            readonly UpdateEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an Update. */
        class Update {
            /**
             * Constructs a new Update.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d.MdmParameterSync.Update.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Update parameters. */
            parameters?: (d2d_sync.MdmParameters | null);
            /**
             * Encodes the specified Update message. Does not implicitly {@link d2d.MdmParameterSync.Update.verify|verify} messages.
             * @param message Update message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d.MdmParameterSync.UpdateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an Update message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d.MdmParameterSync.Update & d2d.MdmParameterSync.Update.$Shape} Update
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d.MdmParameterSync.Update & d2d.MdmParameterSync.Update.$Shape;
        }
        namespace Update {
            /** Properties of an Update. */
            interface $Properties {
                /** Update parameters */
                parameters?: (d2d_sync.MdmParameters | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an Update. */
            type $Shape = {
                parameters?: d2d_sync.MdmParameters.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            };
        }
    }
}
/** Namespace d2d_join. */
export namespace d2d_join {
    /**
     * Properties of a NdToEd.
     * @deprecated Use d2d_join.NdToEd.$Properties instead.
     */
    interface INdToEd extends d2d_join.NdToEd.$Properties {
    }
    type NdToEdEncodable = types.WeakOpaque<INdToEd, {
        readonly NdToEdEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a NdToEd. */
    class NdToEd {
        /**
         * Constructs a new NdToEd.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_join.NdToEd.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** NdToEd registered. */
        registered?: (d2d_join.Registered | null);
        /** NdToEd content. */
        content?: "registered";
        /**
         * Encodes the specified NdToEd message. Does not implicitly {@link d2d_join.NdToEd.verify|verify} messages.
         * @param message NdToEd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_join.NdToEdEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a NdToEd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_join.NdToEd & d2d_join.NdToEd.$Shape} NdToEd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.NdToEd & d2d_join.NdToEd.$Shape;
    }
    namespace NdToEd {
        /** Properties of a NdToEd. */
        interface $Properties {
            /** NdToEd registered */
            registered?: (d2d_join.Registered | null);
            /** NdToEd content */
            content?: "registered";
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of a NdToEd. */
        type $Shape = {
            registered?: d2d_join.Registered.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            content?: undefined;
            registered?: null;
        } | {
            content?: "registered";
            registered: d2d_join.Registered.$Shape;
        }));
    }
    /**
     * Properties of an EdToNd.
     * @deprecated Use d2d_join.EdToNd.$Properties instead.
     */
    interface IEdToNd extends d2d_join.EdToNd.$Properties {
    }
    type EdToNdEncodable = types.WeakOpaque<IEdToNd, {
        readonly EdToNdEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an EdToNd. */
    class EdToNd {
        /**
         * Constructs a new EdToNd.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_join.EdToNd.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** EdToNd begin. */
        begin?: (d2d_join.Begin | null);
        /** EdToNd blobData. */
        blobData?: (common.BlobData | null);
        /** EdToNd essentialData. */
        essentialData?: (d2d_join.EssentialData | null);
        /** EdToNd content. */
        content?: ("begin" | "blobData" | "essentialData");
        /**
         * Encodes the specified EdToNd message. Does not implicitly {@link d2d_join.EdToNd.verify|verify} messages.
         * @param message EdToNd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_join.EdToNdEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an EdToNd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_join.EdToNd & d2d_join.EdToNd.$Shape} EdToNd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.EdToNd & d2d_join.EdToNd.$Shape;
    }
    namespace EdToNd {
        /** Properties of an EdToNd. */
        interface $Properties {
            /** EdToNd begin */
            begin?: (d2d_join.Begin | null);
            /** EdToNd blobData */
            blobData?: (common.BlobData | null);
            /** EdToNd essentialData */
            essentialData?: (d2d_join.EssentialData | null);
            /** EdToNd content */
            content?: ("begin" | "blobData" | "essentialData");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of an EdToNd. */
        type $Shape = {
            begin?: d2d_join.Begin.$Shape | null;
            blobData?: common.BlobData.$Shape | null;
            essentialData?: d2d_join.EssentialData.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            content?: undefined;
            begin?: null;
            blobData?: null;
            essentialData?: null;
        } | {
            content?: "begin";
            begin: d2d_join.Begin.$Shape;
            blobData?: null;
            essentialData?: null;
        } | {
            content?: "blobData";
            begin?: null;
            blobData: common.BlobData.$Shape;
            essentialData?: null;
        } | {
            content?: "essentialData";
            begin?: null;
            blobData?: null;
            essentialData: d2d_join.EssentialData.$Shape;
        }));
    }
    /**
     * Properties of a Begin.
     * @deprecated Use d2d_join.Begin.$Properties instead.
     */
    interface IBegin extends d2d_join.Begin.$Properties {
    }
    type BeginEncodable = types.WeakOpaque<IBegin, {
        readonly BeginEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Begin. */
    class Begin {
        /**
         * Constructs a new Begin.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_join.Begin.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified Begin message. Does not implicitly {@link d2d_join.Begin.verify|verify} messages.
         * @param message Begin message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_join.BeginEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Begin message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_join.Begin & d2d_join.Begin.$Shape} Begin
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.Begin & d2d_join.Begin.$Shape;
    }
    namespace Begin {
        /** Properties of a Begin. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Begin. */
        type $Shape = d2d_join.Begin.$Properties;
    }
    /**
     * Properties of an EssentialData.
     * @deprecated Use d2d_join.EssentialData.$Properties instead.
     */
    interface IEssentialData extends d2d_join.EssentialData.$Properties {
    }
    type EssentialDataEncodable = types.WeakOpaque<IEssentialData, {
        readonly EssentialDataEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an EssentialData. */
    class EssentialData {
        /**
         * Constructs a new EssentialData.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_join.EssentialData.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** EssentialData identityData. */
        identityData?: (d2d_join.EssentialData.IdentityData | null);
        /** EssentialData workCredentials. */
        workCredentials?: (d2d_sync.ThreemaWorkCredentials | null);
        /** EssentialData deviceGroupData. */
        deviceGroupData?: (d2d_join.EssentialData.DeviceGroupData | null);
        /** EssentialData userProfile. */
        userProfile?: (d2d_sync.UserProfile | null);
        /** EssentialData settings. */
        settings?: (d2d_sync.Settings | null);
        /** EssentialData mdmParameters. */
        mdmParameters?: (d2d_sync.MdmParameters | null);
        /** EssentialData contacts. */
        contacts: readonly d2d_join.EssentialData.AugmentedContact[];
        /** EssentialData groups. */
        groups: readonly d2d_join.EssentialData.AugmentedGroup[];
        /** EssentialData distributionLists. */
        distributionLists: readonly d2d_join.EssentialData.AugmentedDistributionList[];
        /** EssentialData cspHashedNonces. */
        cspHashedNonces: readonly Uint8Array[];
        /** EssentialData d2dHashedNonces. */
        d2dHashedNonces: readonly Uint8Array[];
        /**
         * Encodes the specified EssentialData message. Does not implicitly {@link d2d_join.EssentialData.verify|verify} messages.
         * @param message EssentialData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_join.EssentialDataEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an EssentialData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_join.EssentialData & d2d_join.EssentialData.$Shape} EssentialData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.EssentialData & d2d_join.EssentialData.$Shape;
    }
    namespace EssentialData {
        /** Properties of an EssentialData. */
        interface $Properties {
            /** EssentialData identityData */
            identityData?: (d2d_join.EssentialData.IdentityData | null);
            /** EssentialData workCredentials */
            workCredentials?: (d2d_sync.ThreemaWorkCredentials | null);
            /** EssentialData deviceGroupData */
            deviceGroupData?: (d2d_join.EssentialData.DeviceGroupData | null);
            /** EssentialData userProfile */
            userProfile?: (d2d_sync.UserProfile | null);
            /** EssentialData settings */
            settings?: (d2d_sync.Settings | null);
            /** EssentialData mdmParameters */
            mdmParameters?: (d2d_sync.MdmParameters | null);
            /** EssentialData contacts */
            contacts?: (readonly d2d_join.EssentialData.AugmentedContact[] | null);
            /** EssentialData groups */
            groups?: (readonly d2d_join.EssentialData.AugmentedGroup[] | null);
            /** EssentialData distributionLists */
            distributionLists?: (readonly d2d_join.EssentialData.AugmentedDistributionList[] | null);
            /** EssentialData cspHashedNonces */
            cspHashedNonces?: (readonly Uint8Array[] | null);
            /** EssentialData d2dHashedNonces */
            d2dHashedNonces?: (readonly Uint8Array[] | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of an EssentialData. */
        type $Shape = {
            identityData?: d2d_join.EssentialData.IdentityData.$Shape | null;
            workCredentials?: d2d_sync.ThreemaWorkCredentials.$Shape | null;
            deviceGroupData?: d2d_join.EssentialData.DeviceGroupData.$Shape | null;
            userProfile?: d2d_sync.UserProfile.$Shape | null;
            settings?: d2d_sync.Settings.$Shape | null;
            mdmParameters?: d2d_sync.MdmParameters.$Shape | null;
            contacts?: readonly d2d_join.EssentialData.AugmentedContact.$Shape[] | null;
            groups?: readonly d2d_join.EssentialData.AugmentedGroup.$Shape[] | null;
            distributionLists?: readonly d2d_join.EssentialData.AugmentedDistributionList.$Shape[] | null;
            cspHashedNonces?: readonly Uint8Array[] | null;
            d2dHashedNonces?: readonly Uint8Array[] | null;
            $unknowns?: readonly Uint8Array[];
        };
        /**
         * Properties of an IdentityData.
         * @deprecated Use d2d_join.EssentialData.IdentityData.$Properties instead.
         */
        interface IIdentityData extends d2d_join.EssentialData.IdentityData.$Properties {
        }
        type IdentityDataEncodable = types.WeakOpaque<IIdentityData, {
            readonly IdentityDataEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an IdentityData. */
        class IdentityData {
            /**
             * Constructs a new IdentityData.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_join.EssentialData.IdentityData.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** IdentityData identity. */
            identity: string;
            /** IdentityData ck. */
            ck: Uint8Array;
            /** IdentityData cspDeviceCookie. */
            cspDeviceCookie: Uint8Array;
            /** IdentityData cspServerGroup. */
            cspServerGroup: string;
            /**
             * Encodes the specified IdentityData message. Does not implicitly {@link d2d_join.EssentialData.IdentityData.verify|verify} messages.
             * @param message IdentityData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_join.EssentialData.IdentityDataEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an IdentityData message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_join.EssentialData.IdentityData & d2d_join.EssentialData.IdentityData.$Shape} IdentityData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.EssentialData.IdentityData & d2d_join.EssentialData.IdentityData.$Shape;
        }
        namespace IdentityData {
            /** Properties of an IdentityData. */
            interface $Properties {
                /** IdentityData identity */
                identity?: (string | null);
                /** IdentityData ck */
                ck?: (Uint8Array | null);
                /** IdentityData cspDeviceCookie */
                cspDeviceCookie?: (Uint8Array | null);
                /** IdentityData cspServerGroup */
                cspServerGroup?: (string | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an IdentityData. */
            type $Shape = d2d_join.EssentialData.IdentityData.$Properties;
        }
        /**
         * Properties of a DeviceGroupData.
         * @deprecated Use d2d_join.EssentialData.DeviceGroupData.$Properties instead.
         */
        interface IDeviceGroupData extends d2d_join.EssentialData.DeviceGroupData.$Properties {
        }
        type DeviceGroupDataEncodable = types.WeakOpaque<IDeviceGroupData, {
            readonly DeviceGroupDataEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a DeviceGroupData. */
        class DeviceGroupData {
            /**
             * Constructs a new DeviceGroupData.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_join.EssentialData.DeviceGroupData.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** DeviceGroupData dgk. */
            dgk: Uint8Array;
            /**
             * Encodes the specified DeviceGroupData message. Does not implicitly {@link d2d_join.EssentialData.DeviceGroupData.verify|verify} messages.
             * @param message DeviceGroupData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_join.EssentialData.DeviceGroupDataEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a DeviceGroupData message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_join.EssentialData.DeviceGroupData & d2d_join.EssentialData.DeviceGroupData.$Shape} DeviceGroupData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.EssentialData.DeviceGroupData & d2d_join.EssentialData.DeviceGroupData.$Shape;
        }
        namespace DeviceGroupData {
            /** Properties of a DeviceGroupData. */
            interface $Properties {
                /** DeviceGroupData dgk */
                dgk?: (Uint8Array | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a DeviceGroupData. */
            type $Shape = d2d_join.EssentialData.DeviceGroupData.$Properties;
        }
        /**
         * Properties of an AugmentedContact.
         * @deprecated Use d2d_join.EssentialData.AugmentedContact.$Properties instead.
         */
        interface IAugmentedContact extends d2d_join.EssentialData.AugmentedContact.$Properties {
        }
        type AugmentedContactEncodable = types.WeakOpaque<IAugmentedContact, {
            readonly AugmentedContactEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an AugmentedContact. */
        class AugmentedContact {
            /**
             * Constructs a new AugmentedContact.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_join.EssentialData.AugmentedContact.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** AugmentedContact contact. */
            contact?: (d2d_sync.Contact | null);
            /** AugmentedContact lastUpdateAt. */
            lastUpdateAt?: (Long | null);
            /**
             * Encodes the specified AugmentedContact message. Does not implicitly {@link d2d_join.EssentialData.AugmentedContact.verify|verify} messages.
             * @param message AugmentedContact message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_join.EssentialData.AugmentedContactEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an AugmentedContact message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_join.EssentialData.AugmentedContact & d2d_join.EssentialData.AugmentedContact.$Shape} AugmentedContact
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.EssentialData.AugmentedContact & d2d_join.EssentialData.AugmentedContact.$Shape;
        }
        namespace AugmentedContact {
            /** Properties of an AugmentedContact. */
            interface $Properties {
                /** AugmentedContact contact */
                contact?: (d2d_sync.Contact | null);
                /** AugmentedContact lastUpdateAt */
                lastUpdateAt?: (Long | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an AugmentedContact. */
            type $Shape = {
                contact?: d2d_sync.Contact.$Shape | null;
                lastUpdateAt?: Long | null;
                $unknowns?: readonly Uint8Array[];
            };
        }
        /**
         * Properties of an AugmentedGroup.
         * @deprecated Use d2d_join.EssentialData.AugmentedGroup.$Properties instead.
         */
        interface IAugmentedGroup extends d2d_join.EssentialData.AugmentedGroup.$Properties {
        }
        type AugmentedGroupEncodable = types.WeakOpaque<IAugmentedGroup, {
            readonly AugmentedGroupEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an AugmentedGroup. */
        class AugmentedGroup {
            /**
             * Constructs a new AugmentedGroup.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_join.EssentialData.AugmentedGroup.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** AugmentedGroup group. */
            group?: (d2d_sync.Group | null);
            /** AugmentedGroup lastUpdateAt. */
            lastUpdateAt: Long;
            /**
             * Encodes the specified AugmentedGroup message. Does not implicitly {@link d2d_join.EssentialData.AugmentedGroup.verify|verify} messages.
             * @param message AugmentedGroup message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_join.EssentialData.AugmentedGroupEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an AugmentedGroup message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_join.EssentialData.AugmentedGroup & d2d_join.EssentialData.AugmentedGroup.$Shape} AugmentedGroup
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.EssentialData.AugmentedGroup & d2d_join.EssentialData.AugmentedGroup.$Shape;
        }
        namespace AugmentedGroup {
            /** Properties of an AugmentedGroup. */
            interface $Properties {
                /** AugmentedGroup group */
                group?: (d2d_sync.Group | null);
                /** AugmentedGroup lastUpdateAt */
                lastUpdateAt?: (Long | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an AugmentedGroup. */
            type $Shape = {
                group?: d2d_sync.Group.$Shape | null;
                lastUpdateAt?: Long | null;
                $unknowns?: readonly Uint8Array[];
            };
        }
        /**
         * Properties of an AugmentedDistributionList.
         * @deprecated Use d2d_join.EssentialData.AugmentedDistributionList.$Properties instead.
         */
        interface IAugmentedDistributionList extends d2d_join.EssentialData.AugmentedDistributionList.$Properties {
        }
        type AugmentedDistributionListEncodable = types.WeakOpaque<IAugmentedDistributionList, {
            readonly AugmentedDistributionListEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an AugmentedDistributionList. */
        class AugmentedDistributionList {
            /**
             * Constructs a new AugmentedDistributionList.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_join.EssentialData.AugmentedDistributionList.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** AugmentedDistributionList distributionList. */
            distributionList?: (d2d_sync.DistributionList | null);
            /** AugmentedDistributionList lastUpdateAt. */
            lastUpdateAt: Long;
            /**
             * Encodes the specified AugmentedDistributionList message. Does not implicitly {@link d2d_join.EssentialData.AugmentedDistributionList.verify|verify} messages.
             * @param message AugmentedDistributionList message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_join.EssentialData.AugmentedDistributionListEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an AugmentedDistributionList message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_join.EssentialData.AugmentedDistributionList & d2d_join.EssentialData.AugmentedDistributionList.$Shape} AugmentedDistributionList
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.EssentialData.AugmentedDistributionList & d2d_join.EssentialData.AugmentedDistributionList.$Shape;
        }
        namespace AugmentedDistributionList {
            /** Properties of an AugmentedDistributionList. */
            interface $Properties {
                /** AugmentedDistributionList distributionList */
                distributionList?: (d2d_sync.DistributionList | null);
                /** AugmentedDistributionList lastUpdateAt */
                lastUpdateAt?: (Long | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of an AugmentedDistributionList. */
            type $Shape = d2d_join.EssentialData.AugmentedDistributionList.$Properties;
        }
    }
    /**
     * Properties of a Registered.
     * @deprecated Use d2d_join.Registered.$Properties instead.
     */
    interface IRegistered extends d2d_join.Registered.$Properties {
    }
    type RegisteredEncodable = types.WeakOpaque<IRegistered, {
        readonly RegisteredEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Registered. */
    class Registered {
        /**
         * Constructs a new Registered.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_join.Registered.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified Registered message. Does not implicitly {@link d2d_join.Registered.verify|verify} messages.
         * @param message Registered message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_join.RegisteredEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Registered message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_join.Registered & d2d_join.Registered.$Shape} Registered
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_join.Registered & d2d_join.Registered.$Shape;
    }
    namespace Registered {
        /** Properties of a Registered. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Registered. */
        type $Shape = d2d_join.Registered.$Properties;
    }
}
/** Namespace d2d_rendezvous. */
export namespace d2d_rendezvous {
    /**
     * Properties of a RendezvousInit.
     * @deprecated Use d2d_rendezvous.RendezvousInit.$Properties instead.
     */
    interface IRendezvousInit extends d2d_rendezvous.RendezvousInit.$Properties {
    }
    type RendezvousInitEncodable = types.WeakOpaque<IRendezvousInit, {
        readonly RendezvousInitEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a RendezvousInit. */
    class RendezvousInit {
        /**
         * Constructs a new RendezvousInit.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_rendezvous.RendezvousInit.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** RendezvousInit version. */
        version: d2d_rendezvous.RendezvousInit.Version;
        /** RendezvousInit ak. */
        ak: Uint8Array;
        /** RendezvousInit relayedWebSocket. */
        relayedWebSocket?: (d2d_rendezvous.RendezvousInit.RelayedWebSocket | null);
        /** RendezvousInit directTcpServer. */
        directTcpServer?: (d2d_rendezvous.RendezvousInit.DirectTcpServer | null);
        /**
         * Encodes the specified RendezvousInit message. Does not implicitly {@link d2d_rendezvous.RendezvousInit.verify|verify} messages.
         * @param message RendezvousInit message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_rendezvous.RendezvousInitEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a RendezvousInit message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_rendezvous.RendezvousInit & d2d_rendezvous.RendezvousInit.$Shape} RendezvousInit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.RendezvousInit & d2d_rendezvous.RendezvousInit.$Shape;
    }
    namespace RendezvousInit {
        /** Properties of a RendezvousInit. */
        interface $Properties {
            /** RendezvousInit version */
            version?: (d2d_rendezvous.RendezvousInit.Version | null);
            /** RendezvousInit ak */
            ak?: (Uint8Array | null);
            /** RendezvousInit relayedWebSocket */
            relayedWebSocket?: (d2d_rendezvous.RendezvousInit.RelayedWebSocket | null);
            /** RendezvousInit directTcpServer */
            directTcpServer?: (d2d_rendezvous.RendezvousInit.DirectTcpServer | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a RendezvousInit. */
        type $Shape = d2d_rendezvous.RendezvousInit.$Properties;
        /** Version enum. */
        enum Version {
            /** V1_0 value */
            V1_0 = 0
        }
        /** NetworkCost enum. */
        enum NetworkCost {
            /** UNKNOWN value */
            UNKNOWN = 0,
            /** UNMETERED value */
            UNMETERED = 1,
            /** METERED value */
            METERED = 2
        }
        /**
         * Properties of a RelayedWebSocket.
         * @deprecated Use d2d_rendezvous.RendezvousInit.RelayedWebSocket.$Properties instead.
         */
        interface IRelayedWebSocket extends d2d_rendezvous.RendezvousInit.RelayedWebSocket.$Properties {
        }
        type RelayedWebSocketEncodable = types.WeakOpaque<IRelayedWebSocket, {
            readonly RelayedWebSocketEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a RelayedWebSocket. */
        class RelayedWebSocket {
            /**
             * Constructs a new RelayedWebSocket.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_rendezvous.RendezvousInit.RelayedWebSocket.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** RelayedWebSocket pathId. */
            pathId: number;
            /** RelayedWebSocket networkCost. */
            networkCost: d2d_rendezvous.RendezvousInit.NetworkCost;
            /** RelayedWebSocket url. */
            url: string;
            /**
             * Encodes the specified RelayedWebSocket message. Does not implicitly {@link d2d_rendezvous.RendezvousInit.RelayedWebSocket.verify|verify} messages.
             * @param message RelayedWebSocket message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_rendezvous.RendezvousInit.RelayedWebSocketEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a RelayedWebSocket message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_rendezvous.RendezvousInit.RelayedWebSocket & d2d_rendezvous.RendezvousInit.RelayedWebSocket.$Shape} RelayedWebSocket
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.RendezvousInit.RelayedWebSocket & d2d_rendezvous.RendezvousInit.RelayedWebSocket.$Shape;
        }
        namespace RelayedWebSocket {
            /** Properties of a RelayedWebSocket. */
            interface $Properties {
                /** RelayedWebSocket pathId */
                pathId?: (number | null);
                /** RelayedWebSocket networkCost */
                networkCost?: (d2d_rendezvous.RendezvousInit.NetworkCost | null);
                /** RelayedWebSocket url */
                url?: (string | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a RelayedWebSocket. */
            type $Shape = d2d_rendezvous.RendezvousInit.RelayedWebSocket.$Properties;
        }
        /**
         * Properties of a DirectTcpServer.
         * @deprecated Use d2d_rendezvous.RendezvousInit.DirectTcpServer.$Properties instead.
         */
        interface IDirectTcpServer extends d2d_rendezvous.RendezvousInit.DirectTcpServer.$Properties {
        }
        type DirectTcpServerEncodable = types.WeakOpaque<IDirectTcpServer, {
            readonly DirectTcpServerEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a DirectTcpServer. */
        class DirectTcpServer {
            /**
             * Constructs a new DirectTcpServer.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_rendezvous.RendezvousInit.DirectTcpServer.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** DirectTcpServer port. */
            port: number;
            /** DirectTcpServer ipAddresses. */
            ipAddresses: readonly d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress[];
            /**
             * Encodes the specified DirectTcpServer message. Does not implicitly {@link d2d_rendezvous.RendezvousInit.DirectTcpServer.verify|verify} messages.
             * @param message DirectTcpServer message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_rendezvous.RendezvousInit.DirectTcpServerEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a DirectTcpServer message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_rendezvous.RendezvousInit.DirectTcpServer & d2d_rendezvous.RendezvousInit.DirectTcpServer.$Shape} DirectTcpServer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.RendezvousInit.DirectTcpServer & d2d_rendezvous.RendezvousInit.DirectTcpServer.$Shape;
        }
        namespace DirectTcpServer {
            /** Properties of a DirectTcpServer. */
            interface $Properties {
                /** DirectTcpServer port */
                port?: (number | null);
                /** DirectTcpServer ipAddresses */
                ipAddresses?: (readonly d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress[] | null);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a DirectTcpServer. */
            type $Shape = d2d_rendezvous.RendezvousInit.DirectTcpServer.$Properties;
            /**
             * Properties of an IpAddress.
             * @deprecated Use d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress.$Properties instead.
             */
            interface IIpAddress extends d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress.$Properties {
            }
            type IpAddressEncodable = types.WeakOpaque<IIpAddress, {
                readonly IpAddressEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an IpAddress. */
            class IpAddress {
                /**
                 * Constructs a new IpAddress.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** IpAddress pathId. */
                pathId: number;
                /** IpAddress networkCost. */
                networkCost: d2d_rendezvous.RendezvousInit.NetworkCost;
                /** IpAddress ip. */
                ip: string;
                /**
                 * Encodes the specified IpAddress message. Does not implicitly {@link d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress.verify|verify} messages.
                 * @param message IpAddress message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddressEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an IpAddress message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress & d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress.$Shape} IpAddress
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress & d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress.$Shape;
            }
            namespace IpAddress {
                /** Properties of an IpAddress. */
                interface $Properties {
                    /** IpAddress pathId */
                    pathId?: (number | null);
                    /** IpAddress networkCost */
                    networkCost?: (d2d_rendezvous.RendezvousInit.NetworkCost | null);
                    /** IpAddress ip */
                    ip?: (string | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an IpAddress. */
                type $Shape = d2d_rendezvous.RendezvousInit.DirectTcpServer.IpAddress.$Properties;
            }
        }
    }
    /**
     * Properties of a Handshake.
     * @deprecated Use d2d_rendezvous.Handshake.$Properties instead.
     */
    interface IHandshake extends d2d_rendezvous.Handshake.$Properties {
    }
    type HandshakeEncodable = types.WeakOpaque<IHandshake, {
        readonly HandshakeEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Handshake. */
    class Handshake {
        /**
         * Constructs a new Handshake.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_rendezvous.Handshake.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified Handshake message. Does not implicitly {@link d2d_rendezvous.Handshake.verify|verify} messages.
         * @param message Handshake message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_rendezvous.HandshakeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Handshake message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_rendezvous.Handshake & d2d_rendezvous.Handshake.$Shape} Handshake
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.Handshake & d2d_rendezvous.Handshake.$Shape;
    }
    namespace Handshake {
        /** Properties of a Handshake. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Handshake. */
        type $Shape = d2d_rendezvous.Handshake.$Properties;
        /**
         * Properties of a RrdToRid.
         * @deprecated Use d2d_rendezvous.Handshake.RrdToRid.$Properties instead.
         */
        interface IRrdToRid extends d2d_rendezvous.Handshake.RrdToRid.$Properties {
        }
        type RrdToRidEncodable = types.WeakOpaque<IRrdToRid, {
            readonly RrdToRidEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a RrdToRid. */
        class RrdToRid {
            /**
             * Constructs a new RrdToRid.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_rendezvous.Handshake.RrdToRid.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /**
             * Encodes the specified RrdToRid message. Does not implicitly {@link d2d_rendezvous.Handshake.RrdToRid.verify|verify} messages.
             * @param message RrdToRid message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_rendezvous.Handshake.RrdToRidEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a RrdToRid message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_rendezvous.Handshake.RrdToRid & d2d_rendezvous.Handshake.RrdToRid.$Shape} RrdToRid
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.Handshake.RrdToRid & d2d_rendezvous.Handshake.RrdToRid.$Shape;
        }
        namespace RrdToRid {
            /** Properties of a RrdToRid. */
            interface $Properties {
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a RrdToRid. */
            type $Shape = d2d_rendezvous.Handshake.RrdToRid.$Properties;
            /**
             * Properties of a Hello.
             * @deprecated Use d2d_rendezvous.Handshake.RrdToRid.Hello.$Properties instead.
             */
            interface IHello extends d2d_rendezvous.Handshake.RrdToRid.Hello.$Properties {
            }
            type HelloEncodable = types.WeakOpaque<IHello, {
                readonly HelloEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents a Hello. */
            class Hello {
                /**
                 * Constructs a new Hello.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: d2d_rendezvous.Handshake.RrdToRid.Hello.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Hello challenge. */
                challenge: Uint8Array;
                /** Hello etk. */
                etk: Uint8Array;
                /**
                 * Encodes the specified Hello message. Does not implicitly {@link d2d_rendezvous.Handshake.RrdToRid.Hello.verify|verify} messages.
                 * @param message Hello message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: d2d_rendezvous.Handshake.RrdToRid.HelloEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes a Hello message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {d2d_rendezvous.Handshake.RrdToRid.Hello & d2d_rendezvous.Handshake.RrdToRid.Hello.$Shape} Hello
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.Handshake.RrdToRid.Hello & d2d_rendezvous.Handshake.RrdToRid.Hello.$Shape;
            }
            namespace Hello {
                /** Properties of a Hello. */
                interface $Properties {
                    /** Hello challenge */
                    challenge?: (Uint8Array | null);
                    /** Hello etk */
                    etk?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of a Hello. */
                type $Shape = d2d_rendezvous.Handshake.RrdToRid.Hello.$Properties;
            }
            /**
             * Properties of an Auth.
             * @deprecated Use d2d_rendezvous.Handshake.RrdToRid.Auth.$Properties instead.
             */
            interface IAuth extends d2d_rendezvous.Handshake.RrdToRid.Auth.$Properties {
            }
            type AuthEncodable = types.WeakOpaque<IAuth, {
                readonly AuthEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an Auth. */
            class Auth {
                /**
                 * Constructs a new Auth.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: d2d_rendezvous.Handshake.RrdToRid.Auth.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** Auth response. */
                response: Uint8Array;
                /**
                 * Encodes the specified Auth message. Does not implicitly {@link d2d_rendezvous.Handshake.RrdToRid.Auth.verify|verify} messages.
                 * @param message Auth message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: d2d_rendezvous.Handshake.RrdToRid.AuthEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an Auth message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {d2d_rendezvous.Handshake.RrdToRid.Auth & d2d_rendezvous.Handshake.RrdToRid.Auth.$Shape} Auth
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.Handshake.RrdToRid.Auth & d2d_rendezvous.Handshake.RrdToRid.Auth.$Shape;
            }
            namespace Auth {
                /** Properties of an Auth. */
                interface $Properties {
                    /** Auth response */
                    response?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an Auth. */
                type $Shape = d2d_rendezvous.Handshake.RrdToRid.Auth.$Properties;
            }
        }
        /**
         * Properties of a RidToRrd.
         * @deprecated Use d2d_rendezvous.Handshake.RidToRrd.$Properties instead.
         */
        interface IRidToRrd extends d2d_rendezvous.Handshake.RidToRrd.$Properties {
        }
        type RidToRrdEncodable = types.WeakOpaque<IRidToRrd, {
            readonly RidToRrdEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a RidToRrd. */
        class RidToRrd {
            /**
             * Constructs a new RidToRrd.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2d_rendezvous.Handshake.RidToRrd.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /**
             * Encodes the specified RidToRrd message. Does not implicitly {@link d2d_rendezvous.Handshake.RidToRrd.verify|verify} messages.
             * @param message RidToRrd message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2d_rendezvous.Handshake.RidToRrdEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a RidToRrd message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2d_rendezvous.Handshake.RidToRrd & d2d_rendezvous.Handshake.RidToRrd.$Shape} RidToRrd
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.Handshake.RidToRrd & d2d_rendezvous.Handshake.RidToRrd.$Shape;
        }
        namespace RidToRrd {
            /** Properties of a RidToRrd. */
            interface $Properties {
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Shape of a RidToRrd. */
            type $Shape = d2d_rendezvous.Handshake.RidToRrd.$Properties;
            /**
             * Properties of an AuthHello.
             * @deprecated Use d2d_rendezvous.Handshake.RidToRrd.AuthHello.$Properties instead.
             */
            interface IAuthHello extends d2d_rendezvous.Handshake.RidToRrd.AuthHello.$Properties {
            }
            type AuthHelloEncodable = types.WeakOpaque<IAuthHello, {
                readonly AuthHelloEncodable: unique symbol;
            } & tag.ProtobufMessage>;
            /** Represents an AuthHello. */
            class AuthHello {
                /**
                 * Constructs a new AuthHello.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: d2d_rendezvous.Handshake.RidToRrd.AuthHello.$Properties);
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
                /** AuthHello response. */
                response: Uint8Array;
                /** AuthHello challenge. */
                challenge: Uint8Array;
                /** AuthHello etk. */
                etk: Uint8Array;
                /**
                 * Encodes the specified AuthHello message. Does not implicitly {@link d2d_rendezvous.Handshake.RidToRrd.AuthHello.verify|verify} messages.
                 * @param message AuthHello message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                static encode(message: d2d_rendezvous.Handshake.RidToRrd.AuthHelloEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
                /**
                 * Decodes an AuthHello message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns {d2d_rendezvous.Handshake.RidToRrd.AuthHello & d2d_rendezvous.Handshake.RidToRrd.AuthHello.$Shape} AuthHello
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.Handshake.RidToRrd.AuthHello & d2d_rendezvous.Handshake.RidToRrd.AuthHello.$Shape;
            }
            namespace AuthHello {
                /** Properties of an AuthHello. */
                interface $Properties {
                    /** AuthHello response */
                    response?: (Uint8Array | null);
                    /** AuthHello challenge */
                    challenge?: (Uint8Array | null);
                    /** AuthHello etk */
                    etk?: (Uint8Array | null);
                    /** Unknown fields preserved while decoding when enabled */
                    $unknowns?: readonly Uint8Array[];
                }
                /** Shape of an AuthHello. */
                type $Shape = d2d_rendezvous.Handshake.RidToRrd.AuthHello.$Properties;
            }
        }
    }
    /**
     * Properties of a Nominate.
     * @deprecated Use d2d_rendezvous.Nominate.$Properties instead.
     */
    interface INominate extends d2d_rendezvous.Nominate.$Properties {
    }
    type NominateEncodable = types.WeakOpaque<INominate, {
        readonly NominateEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a Nominate. */
    class Nominate {
        /**
         * Constructs a new Nominate.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2d_rendezvous.Nominate.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified Nominate message. Does not implicitly {@link d2d_rendezvous.Nominate.verify|verify} messages.
         * @param message Nominate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2d_rendezvous.NominateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a Nominate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2d_rendezvous.Nominate & d2d_rendezvous.Nominate.$Shape} Nominate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2d_rendezvous.Nominate & d2d_rendezvous.Nominate.$Shape;
    }
    namespace Nominate {
        /** Properties of a Nominate. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a Nominate. */
        type $Shape = d2d_rendezvous.Nominate.$Properties;
    }
}
/** Namespace d2m. */
export namespace d2m {
    /** ProtocolVersion enum. */
    enum ProtocolVersion {
        /** V0 value */
        V0 = 0
    }
    /**
     * Properties of a ClientUrlInfo.
     * @deprecated Use d2m.ClientUrlInfo.$Properties instead.
     */
    interface IClientUrlInfo extends d2m.ClientUrlInfo.$Properties {
    }
    type ClientUrlInfoEncodable = types.WeakOpaque<IClientUrlInfo, {
        readonly ClientUrlInfoEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ClientUrlInfo. */
    class ClientUrlInfo {
        /**
         * Constructs a new ClientUrlInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.ClientUrlInfo.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** ClientUrlInfo deviceGroupId. */
        deviceGroupId: Uint8Array;
        /** ClientUrlInfo serverGroup. */
        serverGroup: string;
        /**
         * Encodes the specified ClientUrlInfo message. Does not implicitly {@link d2m.ClientUrlInfo.verify|verify} messages.
         * @param message ClientUrlInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.ClientUrlInfoEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ClientUrlInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.ClientUrlInfo & d2m.ClientUrlInfo.$Shape} ClientUrlInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.ClientUrlInfo & d2m.ClientUrlInfo.$Shape;
    }
    namespace ClientUrlInfo {
        /** Properties of a ClientUrlInfo. */
        interface $Properties {
            /** ClientUrlInfo deviceGroupId */
            deviceGroupId?: (Uint8Array | null);
            /** ClientUrlInfo serverGroup */
            serverGroup?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ClientUrlInfo. */
        type $Shape = d2m.ClientUrlInfo.$Properties;
    }
    /**
     * Properties of a ServerHello.
     * @deprecated Use d2m.ServerHello.$Properties instead.
     */
    interface IServerHello extends d2m.ServerHello.$Properties {
    }
    type ServerHelloEncodable = types.WeakOpaque<IServerHello, {
        readonly ServerHelloEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ServerHello. */
    class ServerHello {
        /**
         * Constructs a new ServerHello.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.ServerHello.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** ServerHello version. */
        version: number;
        /** ServerHello esk. */
        esk: Uint8Array;
        /** ServerHello challenge. */
        challenge: Uint8Array;
        /**
         * Encodes the specified ServerHello message. Does not implicitly {@link d2m.ServerHello.verify|verify} messages.
         * @param message ServerHello message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.ServerHelloEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ServerHello message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.ServerHello & d2m.ServerHello.$Shape} ServerHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.ServerHello & d2m.ServerHello.$Shape;
    }
    namespace ServerHello {
        /** Properties of a ServerHello. */
        interface $Properties {
            /** ServerHello version */
            version?: (number | null);
            /** ServerHello esk */
            esk?: (Uint8Array | null);
            /** ServerHello challenge */
            challenge?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ServerHello. */
        type $Shape = d2m.ServerHello.$Properties;
    }
    /** DeviceSlotExpirationPolicy enum. */
    enum DeviceSlotExpirationPolicy {
        /** VOLATILE value */
        VOLATILE = 0,
        /** PERSISTENT value */
        PERSISTENT = 1
    }
    /** DeviceSlotState enum. */
    enum DeviceSlotState {
        /** NEW value */
        NEW = 0,
        /** EXISTING value */
        EXISTING = 1
    }
    /**
     * Properties of a ClientHello.
     * @deprecated Use d2m.ClientHello.$Properties instead.
     */
    interface IClientHello extends d2m.ClientHello.$Properties {
    }
    type ClientHelloEncodable = types.WeakOpaque<IClientHello, {
        readonly ClientHelloEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ClientHello. */
    class ClientHello {
        /**
         * Constructs a new ClientHello.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.ClientHello.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** ClientHello version. */
        version: number;
        /** ClientHello response. */
        response: Uint8Array;
        /** ClientHello deviceId. */
        deviceId: Long;
        /** ClientHello deviceSlotsExhaustedPolicy. */
        deviceSlotsExhaustedPolicy: d2m.ClientHello.DeviceSlotsExhaustedPolicy;
        /** ClientHello deviceSlotExpirationPolicy. */
        deviceSlotExpirationPolicy: d2m.DeviceSlotExpirationPolicy;
        /** ClientHello expectedDeviceSlotState. */
        expectedDeviceSlotState: d2m.DeviceSlotState;
        /** ClientHello encryptedDeviceInfo. */
        encryptedDeviceInfo: Uint8Array;
        /**
         * Encodes the specified ClientHello message. Does not implicitly {@link d2m.ClientHello.verify|verify} messages.
         * @param message ClientHello message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.ClientHelloEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ClientHello message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.ClientHello & d2m.ClientHello.$Shape} ClientHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.ClientHello & d2m.ClientHello.$Shape;
    }
    namespace ClientHello {
        /** Properties of a ClientHello. */
        interface $Properties {
            /** ClientHello version */
            version?: (number | null);
            /** ClientHello response */
            response?: (Uint8Array | null);
            /** ClientHello deviceId */
            deviceId?: (Long | null);
            /** ClientHello deviceSlotsExhaustedPolicy */
            deviceSlotsExhaustedPolicy?: (d2m.ClientHello.DeviceSlotsExhaustedPolicy | null);
            /** ClientHello deviceSlotExpirationPolicy */
            deviceSlotExpirationPolicy?: (d2m.DeviceSlotExpirationPolicy | null);
            /** ClientHello expectedDeviceSlotState */
            expectedDeviceSlotState?: (d2m.DeviceSlotState | null);
            /** ClientHello encryptedDeviceInfo */
            encryptedDeviceInfo?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ClientHello. */
        type $Shape = d2m.ClientHello.$Properties;
        /** DeviceSlotsExhaustedPolicy enum. */
        enum DeviceSlotsExhaustedPolicy {
            /** REJECT value */
            REJECT = 0,
            /** DROP_LEAST_RECENT value */
            DROP_LEAST_RECENT = 1
        }
    }
    /**
     * Properties of a ServerInfo.
     * @deprecated Use d2m.ServerInfo.$Properties instead.
     */
    interface IServerInfo extends d2m.ServerInfo.$Properties {
    }
    type ServerInfoEncodable = types.WeakOpaque<IServerInfo, {
        readonly ServerInfoEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ServerInfo. */
    class ServerInfo {
        /**
         * Constructs a new ServerInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.ServerInfo.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** ServerInfo currentTime. */
        currentTime: Long;
        /** ServerInfo maxDeviceSlots. */
        maxDeviceSlots: number;
        /** ServerInfo deviceSlotState. */
        deviceSlotState: d2m.DeviceSlotState;
        /** ServerInfo encryptedSharedDeviceData. */
        encryptedSharedDeviceData: Uint8Array;
        /** ServerInfo reflectionQueueLength. */
        reflectionQueueLength: number;
        /**
         * Encodes the specified ServerInfo message. Does not implicitly {@link d2m.ServerInfo.verify|verify} messages.
         * @param message ServerInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.ServerInfoEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ServerInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.ServerInfo & d2m.ServerInfo.$Shape} ServerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.ServerInfo & d2m.ServerInfo.$Shape;
    }
    namespace ServerInfo {
        /** Properties of a ServerInfo. */
        interface $Properties {
            /** ServerInfo currentTime */
            currentTime?: (Long | null);
            /** ServerInfo maxDeviceSlots */
            maxDeviceSlots?: (number | null);
            /** ServerInfo deviceSlotState */
            deviceSlotState?: (d2m.DeviceSlotState | null);
            /** ServerInfo encryptedSharedDeviceData */
            encryptedSharedDeviceData?: (Uint8Array | null);
            /** ServerInfo reflectionQueueLength */
            reflectionQueueLength?: (number | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ServerInfo. */
        type $Shape = d2m.ServerInfo.$Properties;
    }
    /**
     * Properties of a ReflectionQueueDry.
     * @deprecated Use d2m.ReflectionQueueDry.$Properties instead.
     */
    interface IReflectionQueueDry extends d2m.ReflectionQueueDry.$Properties {
    }
    type ReflectionQueueDryEncodable = types.WeakOpaque<IReflectionQueueDry, {
        readonly ReflectionQueueDryEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ReflectionQueueDry. */
    class ReflectionQueueDry {
        /**
         * Constructs a new ReflectionQueueDry.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.ReflectionQueueDry.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified ReflectionQueueDry message. Does not implicitly {@link d2m.ReflectionQueueDry.verify|verify} messages.
         * @param message ReflectionQueueDry message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.ReflectionQueueDryEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ReflectionQueueDry message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.ReflectionQueueDry & d2m.ReflectionQueueDry.$Shape} ReflectionQueueDry
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.ReflectionQueueDry & d2m.ReflectionQueueDry.$Shape;
    }
    namespace ReflectionQueueDry {
        /** Properties of a ReflectionQueueDry. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ReflectionQueueDry. */
        type $Shape = d2m.ReflectionQueueDry.$Properties;
    }
    /**
     * Properties of a RolePromotedToLeader.
     * @deprecated Use d2m.RolePromotedToLeader.$Properties instead.
     */
    interface IRolePromotedToLeader extends d2m.RolePromotedToLeader.$Properties {
    }
    type RolePromotedToLeaderEncodable = types.WeakOpaque<IRolePromotedToLeader, {
        readonly RolePromotedToLeaderEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a RolePromotedToLeader. */
    class RolePromotedToLeader {
        /**
         * Constructs a new RolePromotedToLeader.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.RolePromotedToLeader.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified RolePromotedToLeader message. Does not implicitly {@link d2m.RolePromotedToLeader.verify|verify} messages.
         * @param message RolePromotedToLeader message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.RolePromotedToLeaderEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a RolePromotedToLeader message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.RolePromotedToLeader & d2m.RolePromotedToLeader.$Shape} RolePromotedToLeader
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.RolePromotedToLeader & d2m.RolePromotedToLeader.$Shape;
    }
    namespace RolePromotedToLeader {
        /** Properties of a RolePromotedToLeader. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a RolePromotedToLeader. */
        type $Shape = d2m.RolePromotedToLeader.$Properties;
    }
    /**
     * Properties of a GetDevicesInfo.
     * @deprecated Use d2m.GetDevicesInfo.$Properties instead.
     */
    interface IGetDevicesInfo extends d2m.GetDevicesInfo.$Properties {
    }
    type GetDevicesInfoEncodable = types.WeakOpaque<IGetDevicesInfo, {
        readonly GetDevicesInfoEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a GetDevicesInfo. */
    class GetDevicesInfo {
        /**
         * Constructs a new GetDevicesInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.GetDevicesInfo.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified GetDevicesInfo message. Does not implicitly {@link d2m.GetDevicesInfo.verify|verify} messages.
         * @param message GetDevicesInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.GetDevicesInfoEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a GetDevicesInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.GetDevicesInfo & d2m.GetDevicesInfo.$Shape} GetDevicesInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.GetDevicesInfo & d2m.GetDevicesInfo.$Shape;
    }
    namespace GetDevicesInfo {
        /** Properties of a GetDevicesInfo. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a GetDevicesInfo. */
        type $Shape = d2m.GetDevicesInfo.$Properties;
    }
    /**
     * Properties of a DevicesInfo.
     * @deprecated Use d2m.DevicesInfo.$Properties instead.
     */
    interface IDevicesInfo extends d2m.DevicesInfo.$Properties {
    }
    type DevicesInfoEncodable = types.WeakOpaque<IDevicesInfo, {
        readonly DevicesInfoEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DevicesInfo. */
    class DevicesInfo {
        /**
         * Constructs a new DevicesInfo.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.DevicesInfo.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DevicesInfo augmentedDeviceInfo. */
        augmentedDeviceInfo: {
            [k: string]: d2m.DevicesInfo.AugmentedDeviceInfo;
        };
        /**
         * Encodes the specified DevicesInfo message. Does not implicitly {@link d2m.DevicesInfo.verify|verify} messages.
         * @param message DevicesInfo message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.DevicesInfoEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DevicesInfo message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.DevicesInfo & d2m.DevicesInfo.$Shape} DevicesInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.DevicesInfo & d2m.DevicesInfo.$Shape;
    }
    namespace DevicesInfo {
        /** Properties of a DevicesInfo. */
        interface $Properties {
            /** DevicesInfo augmentedDeviceInfo */
            augmentedDeviceInfo?: ({
                [k: string]: d2m.DevicesInfo.AugmentedDeviceInfo;
            } | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a DevicesInfo. */
        type $Shape = {
            augmentedDeviceInfo?: {
                [k: string]: d2m.DevicesInfo.AugmentedDeviceInfo.$Shape;
            } | null;
            $unknowns?: readonly Uint8Array[];
        };
        /**
         * Properties of an AugmentedDeviceInfo.
         * @deprecated Use d2m.DevicesInfo.AugmentedDeviceInfo.$Properties instead.
         */
        interface IAugmentedDeviceInfo extends d2m.DevicesInfo.AugmentedDeviceInfo.$Properties {
        }
        type AugmentedDeviceInfoEncodable = types.WeakOpaque<IAugmentedDeviceInfo, {
            readonly AugmentedDeviceInfoEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents an AugmentedDeviceInfo. */
        class AugmentedDeviceInfo {
            /**
             * Constructs a new AugmentedDeviceInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: d2m.DevicesInfo.AugmentedDeviceInfo.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** AugmentedDeviceInfo encryptedDeviceInfo. */
            encryptedDeviceInfo: Uint8Array;
            /** AugmentedDeviceInfo connectedSince. */
            connectedSince?: (Long | null);
            /** AugmentedDeviceInfo lastDisconnectAt. */
            lastDisconnectAt?: (Long | null);
            /** AugmentedDeviceInfo deviceSlotExpirationPolicy. */
            deviceSlotExpirationPolicy: d2m.DeviceSlotExpirationPolicy;
            /** AugmentedDeviceInfo connectionState. */
            connectionState?: ("connectedSince" | "lastDisconnectAt");
            /**
             * Encodes the specified AugmentedDeviceInfo message. Does not implicitly {@link d2m.DevicesInfo.AugmentedDeviceInfo.verify|verify} messages.
             * @param message AugmentedDeviceInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: d2m.DevicesInfo.AugmentedDeviceInfoEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes an AugmentedDeviceInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {d2m.DevicesInfo.AugmentedDeviceInfo & d2m.DevicesInfo.AugmentedDeviceInfo.$Shape} AugmentedDeviceInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.DevicesInfo.AugmentedDeviceInfo & d2m.DevicesInfo.AugmentedDeviceInfo.$Shape;
        }
        namespace AugmentedDeviceInfo {
            /** Properties of an AugmentedDeviceInfo. */
            interface $Properties {
                /** AugmentedDeviceInfo encryptedDeviceInfo */
                encryptedDeviceInfo?: (Uint8Array | null);
                /** AugmentedDeviceInfo connectedSince */
                connectedSince?: (Long | null);
                /** AugmentedDeviceInfo lastDisconnectAt */
                lastDisconnectAt?: (Long | null);
                /** AugmentedDeviceInfo deviceSlotExpirationPolicy */
                deviceSlotExpirationPolicy?: (d2m.DeviceSlotExpirationPolicy | null);
                /** AugmentedDeviceInfo connectionState */
                connectionState?: ("connectedSince" | "lastDisconnectAt");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of an AugmentedDeviceInfo. */
            type $Shape = {
                encryptedDeviceInfo?: Uint8Array | null;
                connectedSince?: Long | null;
                lastDisconnectAt?: Long | null;
                deviceSlotExpirationPolicy?: d2m.DeviceSlotExpirationPolicy | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                connectionState?: undefined;
                connectedSince?: null;
                lastDisconnectAt?: null;
            } | {
                connectionState?: "connectedSince";
                connectedSince: Long;
                lastDisconnectAt?: null;
            } | {
                connectionState?: "lastDisconnectAt";
                connectedSince?: null;
                lastDisconnectAt: Long;
            }));
        }
    }
    /**
     * Properties of a DropDevice.
     * @deprecated Use d2m.DropDevice.$Properties instead.
     */
    interface IDropDevice extends d2m.DropDevice.$Properties {
    }
    type DropDeviceEncodable = types.WeakOpaque<IDropDevice, {
        readonly DropDeviceEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DropDevice. */
    class DropDevice {
        /**
         * Constructs a new DropDevice.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.DropDevice.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DropDevice deviceId. */
        deviceId: Long;
        /**
         * Encodes the specified DropDevice message. Does not implicitly {@link d2m.DropDevice.verify|verify} messages.
         * @param message DropDevice message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.DropDeviceEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DropDevice message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.DropDevice & d2m.DropDevice.$Shape} DropDevice
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.DropDevice & d2m.DropDevice.$Shape;
    }
    namespace DropDevice {
        /** Properties of a DropDevice. */
        interface $Properties {
            /** DropDevice deviceId */
            deviceId?: (Long | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a DropDevice. */
        type $Shape = d2m.DropDevice.$Properties;
    }
    /**
     * Properties of a DropDeviceAck.
     * @deprecated Use d2m.DropDeviceAck.$Properties instead.
     */
    interface IDropDeviceAck extends d2m.DropDeviceAck.$Properties {
    }
    type DropDeviceAckEncodable = types.WeakOpaque<IDropDeviceAck, {
        readonly DropDeviceAckEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DropDeviceAck. */
    class DropDeviceAck {
        /**
         * Constructs a new DropDeviceAck.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.DropDeviceAck.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DropDeviceAck deviceId. */
        deviceId: Long;
        /**
         * Encodes the specified DropDeviceAck message. Does not implicitly {@link d2m.DropDeviceAck.verify|verify} messages.
         * @param message DropDeviceAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.DropDeviceAckEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DropDeviceAck message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.DropDeviceAck & d2m.DropDeviceAck.$Shape} DropDeviceAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.DropDeviceAck & d2m.DropDeviceAck.$Shape;
    }
    namespace DropDeviceAck {
        /** Properties of a DropDeviceAck. */
        interface $Properties {
            /** DropDeviceAck deviceId */
            deviceId?: (Long | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a DropDeviceAck. */
        type $Shape = d2m.DropDeviceAck.$Properties;
    }
    /**
     * Properties of a SetSharedDeviceData.
     * @deprecated Use d2m.SetSharedDeviceData.$Properties instead.
     */
    interface ISetSharedDeviceData extends d2m.SetSharedDeviceData.$Properties {
    }
    type SetSharedDeviceDataEncodable = types.WeakOpaque<ISetSharedDeviceData, {
        readonly SetSharedDeviceDataEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a SetSharedDeviceData. */
    class SetSharedDeviceData {
        /**
         * Constructs a new SetSharedDeviceData.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.SetSharedDeviceData.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** SetSharedDeviceData encryptedSharedDeviceData. */
        encryptedSharedDeviceData: Uint8Array;
        /**
         * Encodes the specified SetSharedDeviceData message. Does not implicitly {@link d2m.SetSharedDeviceData.verify|verify} messages.
         * @param message SetSharedDeviceData message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.SetSharedDeviceDataEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a SetSharedDeviceData message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.SetSharedDeviceData & d2m.SetSharedDeviceData.$Shape} SetSharedDeviceData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.SetSharedDeviceData & d2m.SetSharedDeviceData.$Shape;
    }
    namespace SetSharedDeviceData {
        /** Properties of a SetSharedDeviceData. */
        interface $Properties {
            /** SetSharedDeviceData encryptedSharedDeviceData */
            encryptedSharedDeviceData?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a SetSharedDeviceData. */
        type $Shape = d2m.SetSharedDeviceData.$Properties;
    }
    /**
     * Properties of a BeginTransaction.
     * @deprecated Use d2m.BeginTransaction.$Properties instead.
     */
    interface IBeginTransaction extends d2m.BeginTransaction.$Properties {
    }
    type BeginTransactionEncodable = types.WeakOpaque<IBeginTransaction, {
        readonly BeginTransactionEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a BeginTransaction. */
    class BeginTransaction {
        /**
         * Constructs a new BeginTransaction.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.BeginTransaction.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** BeginTransaction encryptedScope. */
        encryptedScope: Uint8Array;
        /** BeginTransaction ttl. */
        ttl: number;
        /**
         * Encodes the specified BeginTransaction message. Does not implicitly {@link d2m.BeginTransaction.verify|verify} messages.
         * @param message BeginTransaction message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.BeginTransactionEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a BeginTransaction message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.BeginTransaction & d2m.BeginTransaction.$Shape} BeginTransaction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.BeginTransaction & d2m.BeginTransaction.$Shape;
    }
    namespace BeginTransaction {
        /** Properties of a BeginTransaction. */
        interface $Properties {
            /** BeginTransaction encryptedScope */
            encryptedScope?: (Uint8Array | null);
            /** BeginTransaction ttl */
            ttl?: (number | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a BeginTransaction. */
        type $Shape = d2m.BeginTransaction.$Properties;
    }
    /**
     * Properties of a BeginTransactionAck.
     * @deprecated Use d2m.BeginTransactionAck.$Properties instead.
     */
    interface IBeginTransactionAck extends d2m.BeginTransactionAck.$Properties {
    }
    type BeginTransactionAckEncodable = types.WeakOpaque<IBeginTransactionAck, {
        readonly BeginTransactionAckEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a BeginTransactionAck. */
    class BeginTransactionAck {
        /**
         * Constructs a new BeginTransactionAck.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.BeginTransactionAck.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified BeginTransactionAck message. Does not implicitly {@link d2m.BeginTransactionAck.verify|verify} messages.
         * @param message BeginTransactionAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.BeginTransactionAckEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a BeginTransactionAck message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.BeginTransactionAck & d2m.BeginTransactionAck.$Shape} BeginTransactionAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.BeginTransactionAck & d2m.BeginTransactionAck.$Shape;
    }
    namespace BeginTransactionAck {
        /** Properties of a BeginTransactionAck. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a BeginTransactionAck. */
        type $Shape = d2m.BeginTransactionAck.$Properties;
    }
    /**
     * Properties of a CommitTransaction.
     * @deprecated Use d2m.CommitTransaction.$Properties instead.
     */
    interface ICommitTransaction extends d2m.CommitTransaction.$Properties {
    }
    type CommitTransactionEncodable = types.WeakOpaque<ICommitTransaction, {
        readonly CommitTransactionEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a CommitTransaction. */
    class CommitTransaction {
        /**
         * Constructs a new CommitTransaction.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.CommitTransaction.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified CommitTransaction message. Does not implicitly {@link d2m.CommitTransaction.verify|verify} messages.
         * @param message CommitTransaction message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.CommitTransactionEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a CommitTransaction message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.CommitTransaction & d2m.CommitTransaction.$Shape} CommitTransaction
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.CommitTransaction & d2m.CommitTransaction.$Shape;
    }
    namespace CommitTransaction {
        /** Properties of a CommitTransaction. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a CommitTransaction. */
        type $Shape = d2m.CommitTransaction.$Properties;
    }
    /**
     * Properties of a CommitTransactionAck.
     * @deprecated Use d2m.CommitTransactionAck.$Properties instead.
     */
    interface ICommitTransactionAck extends d2m.CommitTransactionAck.$Properties {
    }
    type CommitTransactionAckEncodable = types.WeakOpaque<ICommitTransactionAck, {
        readonly CommitTransactionAckEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a CommitTransactionAck. */
    class CommitTransactionAck {
        /**
         * Constructs a new CommitTransactionAck.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.CommitTransactionAck.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /**
         * Encodes the specified CommitTransactionAck message. Does not implicitly {@link d2m.CommitTransactionAck.verify|verify} messages.
         * @param message CommitTransactionAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.CommitTransactionAckEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a CommitTransactionAck message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.CommitTransactionAck & d2m.CommitTransactionAck.$Shape} CommitTransactionAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.CommitTransactionAck & d2m.CommitTransactionAck.$Shape;
    }
    namespace CommitTransactionAck {
        /** Properties of a CommitTransactionAck. */
        interface $Properties {
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a CommitTransactionAck. */
        type $Shape = d2m.CommitTransactionAck.$Properties;
    }
    /**
     * Properties of a TransactionRejected.
     * @deprecated Use d2m.TransactionRejected.$Properties instead.
     */
    interface ITransactionRejected extends d2m.TransactionRejected.$Properties {
    }
    type TransactionRejectedEncodable = types.WeakOpaque<ITransactionRejected, {
        readonly TransactionRejectedEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a TransactionRejected. */
    class TransactionRejected {
        /**
         * Constructs a new TransactionRejected.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.TransactionRejected.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** TransactionRejected deviceId. */
        deviceId: Long;
        /** TransactionRejected encryptedScope. */
        encryptedScope: Uint8Array;
        /**
         * Encodes the specified TransactionRejected message. Does not implicitly {@link d2m.TransactionRejected.verify|verify} messages.
         * @param message TransactionRejected message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.TransactionRejectedEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a TransactionRejected message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.TransactionRejected & d2m.TransactionRejected.$Shape} TransactionRejected
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.TransactionRejected & d2m.TransactionRejected.$Shape;
    }
    namespace TransactionRejected {
        /** Properties of a TransactionRejected. */
        interface $Properties {
            /** TransactionRejected deviceId */
            deviceId?: (Long | null);
            /** TransactionRejected encryptedScope */
            encryptedScope?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a TransactionRejected. */
        type $Shape = d2m.TransactionRejected.$Properties;
    }
    /**
     * Properties of a TransactionEnded.
     * @deprecated Use d2m.TransactionEnded.$Properties instead.
     */
    interface ITransactionEnded extends d2m.TransactionEnded.$Properties {
    }
    type TransactionEndedEncodable = types.WeakOpaque<ITransactionEnded, {
        readonly TransactionEndedEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a TransactionEnded. */
    class TransactionEnded {
        /**
         * Constructs a new TransactionEnded.
         * @param [properties] Properties to set
         */
        constructor(properties?: d2m.TransactionEnded.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** TransactionEnded deviceId. */
        deviceId: Long;
        /** TransactionEnded encryptedScope. */
        encryptedScope: Uint8Array;
        /**
         * Encodes the specified TransactionEnded message. Does not implicitly {@link d2m.TransactionEnded.verify|verify} messages.
         * @param message TransactionEnded message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: d2m.TransactionEndedEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a TransactionEnded message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {d2m.TransactionEnded & d2m.TransactionEnded.$Shape} TransactionEnded
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): d2m.TransactionEnded & d2m.TransactionEnded.$Shape;
    }
    namespace TransactionEnded {
        /** Properties of a TransactionEnded. */
        interface $Properties {
            /** TransactionEnded deviceId */
            deviceId?: (Long | null);
            /** TransactionEnded encryptedScope */
            encryptedScope?: (Uint8Array | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a TransactionEnded. */
        type $Shape = d2m.TransactionEnded.$Properties;
    }
}
/** Namespace o2o_call. */
export namespace o2o_call {
    /**
     * Properties of an Envelope.
     * @deprecated Use o2o_call.Envelope.$Properties instead.
     */
    interface IEnvelope extends o2o_call.Envelope.$Properties {
    }
    type EnvelopeEncodable = types.WeakOpaque<IEnvelope, {
        readonly EnvelopeEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents an Envelope. */
    class Envelope {
        /**
         * Constructs a new Envelope.
         * @param [properties] Properties to set
         */
        constructor(properties?: o2o_call.Envelope.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** Envelope padding. */
        padding: Uint8Array;
        /** Envelope videoQualityProfile. */
        videoQualityProfile?: (o2o_call.VideoQualityProfile | null);
        /** Envelope captureStateChange. */
        captureStateChange?: (o2o_call.CaptureState | null);
        /** Envelope content. */
        content?: ("videoQualityProfile" | "captureStateChange");
        /**
         * Encodes the specified Envelope message. Does not implicitly {@link o2o_call.Envelope.verify|verify} messages.
         * @param message Envelope message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: o2o_call.EnvelopeEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes an Envelope message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {o2o_call.Envelope & o2o_call.Envelope.$Shape} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): o2o_call.Envelope & o2o_call.Envelope.$Shape;
    }
    namespace Envelope {
        /** Properties of an Envelope. */
        interface $Properties {
            /** Envelope padding */
            padding?: (Uint8Array | null);
            /** Envelope videoQualityProfile */
            videoQualityProfile?: (o2o_call.VideoQualityProfile | null);
            /** Envelope captureStateChange */
            captureStateChange?: (o2o_call.CaptureState | null);
            /** Envelope content */
            content?: ("videoQualityProfile" | "captureStateChange");
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Narrowed shape of an Envelope. */
        type $Shape = {
            padding?: Uint8Array | null;
            videoQualityProfile?: o2o_call.VideoQualityProfile.$Shape | null;
            captureStateChange?: o2o_call.CaptureState.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        } & (({
            content?: undefined;
            videoQualityProfile?: null;
            captureStateChange?: null;
        } | {
            content?: "videoQualityProfile";
            videoQualityProfile: o2o_call.VideoQualityProfile.$Shape;
            captureStateChange?: null;
        } | {
            content?: "captureStateChange";
            videoQualityProfile?: null;
            captureStateChange: o2o_call.CaptureState.$Shape;
        }));
    }
    /**
     * Properties of a VideoQualityProfile.
     * @deprecated Use o2o_call.VideoQualityProfile.$Properties instead.
     */
    interface IVideoQualityProfile extends o2o_call.VideoQualityProfile.$Properties {
    }
    type VideoQualityProfileEncodable = types.WeakOpaque<IVideoQualityProfile, {
        readonly VideoQualityProfileEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a VideoQualityProfile. */
    class VideoQualityProfile {
        /**
         * Constructs a new VideoQualityProfile.
         * @param [properties] Properties to set
         */
        constructor(properties?: o2o_call.VideoQualityProfile.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** VideoQualityProfile profile. */
        profile: o2o_call.VideoQualityProfile.QualityProfile;
        /** VideoQualityProfile maxBitrateKbps. */
        maxBitrateKbps: number;
        /** VideoQualityProfile maxResolution. */
        maxResolution?: (common.Resolution | null);
        /** VideoQualityProfile maxFps. */
        maxFps: number;
        /**
         * Encodes the specified VideoQualityProfile message. Does not implicitly {@link o2o_call.VideoQualityProfile.verify|verify} messages.
         * @param message VideoQualityProfile message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: o2o_call.VideoQualityProfileEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a VideoQualityProfile message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {o2o_call.VideoQualityProfile & o2o_call.VideoQualityProfile.$Shape} VideoQualityProfile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): o2o_call.VideoQualityProfile & o2o_call.VideoQualityProfile.$Shape;
    }
    namespace VideoQualityProfile {
        /** Properties of a VideoQualityProfile. */
        interface $Properties {
            /** VideoQualityProfile profile */
            profile?: (o2o_call.VideoQualityProfile.QualityProfile | null);
            /** VideoQualityProfile maxBitrateKbps */
            maxBitrateKbps?: (number | null);
            /** VideoQualityProfile maxResolution */
            maxResolution?: (common.Resolution | null);
            /** VideoQualityProfile maxFps */
            maxFps?: (number | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a VideoQualityProfile. */
        type $Shape = o2o_call.VideoQualityProfile.$Properties;
        /** QualityProfile enum. */
        enum QualityProfile {
            /** MAX value */
            MAX = 0,
            /** HIGH value */
            HIGH = 1,
            /** LOW value */
            LOW = 2
        }
    }
    /**
     * Properties of a CaptureState.
     * @deprecated Use o2o_call.CaptureState.$Properties instead.
     */
    interface ICaptureState extends o2o_call.CaptureState.$Properties {
    }
    type CaptureStateEncodable = types.WeakOpaque<ICaptureState, {
        readonly CaptureStateEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a CaptureState. */
    class CaptureState {
        /**
         * Constructs a new CaptureState.
         * @param [properties] Properties to set
         */
        constructor(properties?: o2o_call.CaptureState.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** CaptureState state. */
        state: o2o_call.CaptureState.Mode;
        /** CaptureState device. */
        device: o2o_call.CaptureState.CaptureDevice;
        /**
         * Encodes the specified CaptureState message. Does not implicitly {@link o2o_call.CaptureState.verify|verify} messages.
         * @param message CaptureState message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: o2o_call.CaptureStateEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a CaptureState message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {o2o_call.CaptureState & o2o_call.CaptureState.$Shape} CaptureState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): o2o_call.CaptureState & o2o_call.CaptureState.$Shape;
    }
    namespace CaptureState {
        /** Properties of a CaptureState. */
        interface $Properties {
            /** CaptureState state */
            state?: (o2o_call.CaptureState.Mode | null);
            /** CaptureState device */
            device?: (o2o_call.CaptureState.CaptureDevice | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a CaptureState. */
        type $Shape = o2o_call.CaptureState.$Properties;
        /** Mode enum. */
        enum Mode {
            /** OFF value */
            OFF = 0,
            /** ON value */
            ON = 1
        }
        /** CaptureDevice enum. */
        enum CaptureDevice {
            /** CAMERA value */
            CAMERA = 0,
            /** RESERVED_FOR_SCREEN_SHARE value */
            RESERVED_FOR_SCREEN_SHARE = 1,
            /** MICROPHONE value */
            MICROPHONE = 2
        }
    }
}
/** Namespace url. */
export namespace url {
    /**
     * Properties of a DeviceGroupJoinRequestOrOffer.
     * @deprecated Use url.DeviceGroupJoinRequestOrOffer.$Properties instead.
     */
    interface IDeviceGroupJoinRequestOrOffer extends url.DeviceGroupJoinRequestOrOffer.$Properties {
    }
    type DeviceGroupJoinRequestOrOfferEncodable = types.WeakOpaque<IDeviceGroupJoinRequestOrOffer, {
        readonly DeviceGroupJoinRequestOrOfferEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a DeviceGroupJoinRequestOrOffer. */
    class DeviceGroupJoinRequestOrOffer {
        /**
         * Constructs a new DeviceGroupJoinRequestOrOffer.
         * @param [properties] Properties to set
         */
        constructor(properties?: url.DeviceGroupJoinRequestOrOffer.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** DeviceGroupJoinRequestOrOffer version. */
        version: url.DeviceGroupJoinRequestOrOffer.Version;
        /** DeviceGroupJoinRequestOrOffer d2dProtocolVersion. */
        d2dProtocolVersion: number;
        /** DeviceGroupJoinRequestOrOffer variant. */
        variant?: (url.DeviceGroupJoinRequestOrOffer.Variant | null);
        /** DeviceGroupJoinRequestOrOffer rendezvousInit. */
        rendezvousInit?: (d2d_rendezvous.RendezvousInit | null);
        /**
         * Encodes the specified DeviceGroupJoinRequestOrOffer message. Does not implicitly {@link url.DeviceGroupJoinRequestOrOffer.verify|verify} messages.
         * @param message DeviceGroupJoinRequestOrOffer message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: url.DeviceGroupJoinRequestOrOfferEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a DeviceGroupJoinRequestOrOffer message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {url.DeviceGroupJoinRequestOrOffer & url.DeviceGroupJoinRequestOrOffer.$Shape} DeviceGroupJoinRequestOrOffer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): url.DeviceGroupJoinRequestOrOffer & url.DeviceGroupJoinRequestOrOffer.$Shape;
    }
    namespace DeviceGroupJoinRequestOrOffer {
        /** Properties of a DeviceGroupJoinRequestOrOffer. */
        interface $Properties {
            /** DeviceGroupJoinRequestOrOffer version */
            version?: (url.DeviceGroupJoinRequestOrOffer.Version | null);
            /** DeviceGroupJoinRequestOrOffer d2dProtocolVersion */
            d2dProtocolVersion?: (number | null);
            /** DeviceGroupJoinRequestOrOffer variant */
            variant?: (url.DeviceGroupJoinRequestOrOffer.Variant | null);
            /** DeviceGroupJoinRequestOrOffer rendezvousInit */
            rendezvousInit?: (d2d_rendezvous.RendezvousInit | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a DeviceGroupJoinRequestOrOffer. */
        type $Shape = {
            version?: url.DeviceGroupJoinRequestOrOffer.Version | null;
            d2dProtocolVersion?: number | null;
            variant?: url.DeviceGroupJoinRequestOrOffer.Variant.$Shape | null;
            rendezvousInit?: d2d_rendezvous.RendezvousInit.$Shape | null;
            $unknowns?: readonly Uint8Array[];
        };
        /** Version enum. */
        enum Version {
            /** V1_0 value */
            V1_0 = 0
        }
        /**
         * Properties of a Variant.
         * @deprecated Use url.DeviceGroupJoinRequestOrOffer.Variant.$Properties instead.
         */
        interface IVariant extends url.DeviceGroupJoinRequestOrOffer.Variant.$Properties {
        }
        type VariantEncodable = types.WeakOpaque<IVariant, {
            readonly VariantEncodable: unique symbol;
        } & tag.ProtobufMessage>;
        /** Represents a Variant. */
        class Variant {
            /**
             * Constructs a new Variant.
             * @param [properties] Properties to set
             */
            constructor(properties?: url.DeviceGroupJoinRequestOrOffer.Variant.$Properties);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
            /** Variant requestToJoin. */
            requestToJoin?: (common.Unit | null);
            /** Variant offerToJoin. */
            offerToJoin?: (common.Unit | null);
            /** Variant type. */
            type?: ("requestToJoin" | "offerToJoin");
            /**
             * Encodes the specified Variant message. Does not implicitly {@link url.DeviceGroupJoinRequestOrOffer.Variant.verify|verify} messages.
             * @param message Variant message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            static encode(message: url.DeviceGroupJoinRequestOrOffer.VariantEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
            /**
             * Decodes a Variant message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns {url.DeviceGroupJoinRequestOrOffer.Variant & url.DeviceGroupJoinRequestOrOffer.Variant.$Shape} Variant
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): url.DeviceGroupJoinRequestOrOffer.Variant & url.DeviceGroupJoinRequestOrOffer.Variant.$Shape;
        }
        namespace Variant {
            /** Properties of a Variant. */
            interface $Properties {
                /** Variant requestToJoin */
                requestToJoin?: (common.Unit | null);
                /** Variant offerToJoin */
                offerToJoin?: (common.Unit | null);
                /** Variant type */
                type?: ("requestToJoin" | "offerToJoin");
                /** Unknown fields preserved while decoding when enabled */
                $unknowns?: readonly Uint8Array[];
            }
            /** Narrowed shape of a Variant. */
            type $Shape = {
                requestToJoin?: common.Unit.$Shape | null;
                offerToJoin?: common.Unit.$Shape | null;
                $unknowns?: readonly Uint8Array[];
            } & (({
                type?: undefined;
                requestToJoin?: null;
                offerToJoin?: null;
            } | {
                type?: "requestToJoin";
                requestToJoin: common.Unit.$Shape;
                offerToJoin?: null;
            } | {
                type?: "offerToJoin";
                requestToJoin?: null;
                offerToJoin: common.Unit.$Shape;
            }));
        }
    }
    /**
     * Properties of a ConferenceCallInvite.
     * @deprecated Use url.ConferenceCallInvite.$Properties instead.
     */
    interface IConferenceCallInvite extends url.ConferenceCallInvite.$Properties {
    }
    type ConferenceCallInviteEncodable = types.WeakOpaque<IConferenceCallInvite, {
        readonly ConferenceCallInviteEncodable: unique symbol;
    } & tag.ProtobufMessage>;
    /** Represents a ConferenceCallInvite. */
    class ConferenceCallInvite {
        /**
         * Constructs a new ConferenceCallInvite.
         * @param [properties] Properties to set
         */
        constructor(properties?: url.ConferenceCallInvite.$Properties);
        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: readonly Uint8Array[];
        /** ConferenceCallInvite protocolVersion. */
        protocolVersion: number;
        /** ConferenceCallInvite gck. */
        gck: Uint8Array;
        /** ConferenceCallInvite gcmmkPublic. */
        gcmmkPublic: Uint8Array;
        /** ConferenceCallInvite guestPolicy. */
        guestPolicy: url.ConferenceCallInvite.GuestPolicy;
        /** ConferenceCallInvite joinPolicy. */
        joinPolicy: url.ConferenceCallInvite.JoinPolicy;
        /** ConferenceCallInvite sfuBaseUrl. */
        sfuBaseUrl: string;
        /**
         * Encodes the specified ConferenceCallInvite message. Does not implicitly {@link url.ConferenceCallInvite.verify|verify} messages.
         * @param message ConferenceCallInvite message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: url.ConferenceCallInviteEncodable, writer?: $protobuf.Writer): $protobuf.Writer;
        /**
         * Decodes a ConferenceCallInvite message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {url.ConferenceCallInvite & url.ConferenceCallInvite.$Shape} ConferenceCallInvite
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader | Uint8Array), length?: number): url.ConferenceCallInvite & url.ConferenceCallInvite.$Shape;
    }
    namespace ConferenceCallInvite {
        /** Properties of a ConferenceCallInvite. */
        interface $Properties {
            /** ConferenceCallInvite protocolVersion */
            protocolVersion?: (number | null);
            /** ConferenceCallInvite gck */
            gck?: (Uint8Array | null);
            /** ConferenceCallInvite gcmmkPublic */
            gcmmkPublic?: (Uint8Array | null);
            /** ConferenceCallInvite guestPolicy */
            guestPolicy?: (url.ConferenceCallInvite.GuestPolicy | null);
            /** ConferenceCallInvite joinPolicy */
            joinPolicy?: (url.ConferenceCallInvite.JoinPolicy | null);
            /** ConferenceCallInvite sfuBaseUrl */
            sfuBaseUrl?: (string | null);
            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: readonly Uint8Array[];
        }
        /** Shape of a ConferenceCallInvite. */
        type $Shape = url.ConferenceCallInvite.$Properties;
        /** GuestPolicy enum. */
        enum GuestPolicy {
            /** DENY_GUESTS value */
            DENY_GUESTS = 0,
            /** ALLOW_GUESTS value */
            ALLOW_GUESTS = 1
        }
        /** JoinPolicy enum. */
        enum JoinPolicy {
            /** UNRESTRICTED value */
            UNRESTRICTED = 0,
            /** REQUIRES_MODERATOR_APPROVAL value */
            REQUIRES_MODERATOR_APPROVAL = 1
        }
    }
}
