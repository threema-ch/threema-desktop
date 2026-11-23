/**
 * Construction, encoding and validation helpers for the generated protobuf bindings.
 */

import * as v from '@badrap/valita';
import type {Bare, OpaquePick, TagOf, WeakOpaque} from '@threema/ts-utils/meta/newtype';
import type Long from 'long';
import type {Writer} from 'protobufjs/minimal';

import {common} from '@threema/protocol/protobuf';
import type * as tag from '@threema/protocol/protobuf/tag';
import type {LayerEncoder} from '@threema/protocol/types';

type ProtobufProperty<T> = T extends
    | boolean
    | string
    | number
    | Long
    | Uint8Array
    | readonly unknown[]
    ? T
    : WeakOpaque<T, tag.ProtobufMessage> | undefined;

/**
 * Keys of oneof selectors of a protobuf message, i.e. virtual properties whose value is the name of
 * the oneof's field that is set (e.g. `participant?: 'threema' | 'guest'`).
 */
type OneofSelectorKeys<T> = {
    [K in keyof T]-?: NonNullable<T[K]> extends Exclude<keyof T, K> & string ? K : never;
}[keyof T];

/**
 * Keys of the properties of a protobuf message, excluding `$unknowns` (unknown fields preserved by
 * protobufjs while decoding) and oneof selectors, which are never set or validated explicitly.
 */
type ProtobufPropertyKeys<T> = Exclude<keyof Required<T>, '$unknowns' | OneofSelectorKeys<T>>;

/**
 * Ensures that the provided properties shallowly matches the protobuf message interface.
 */
type ProtobufProperties<T> = {
    [K in ProtobufPropertyKeys<T>]: ProtobufProperty<T[K]>;
};

/**
 * Protobuf-compatible constructor.
 */
export interface ProtobufConstructor {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    encode: (message: any, writer?: Writer) => Writer;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    new (properties: any, ...rest: never[]): any;
}

/**
 * Inferred encodable of a {@link ProtobufConstructor}.
 */
type ProtobufEncodableOf<T extends ProtobufConstructor> = Parameters<T['encode']>[0];

/**
 * Ensures that all properties of a protobuf message are declared explicitly, even if they may be
 * undefined.
 *
 * Note: This intentionally does not match tagged protobuf message instances.
 */
type EntireProtobufPropertiesOf<TProto extends ProtobufConstructor> = ProtobufProperties<
    Bare<ProtobufEncodableOf<TProto>>
>;

/**
 * Tagged instance of a protobuf message where all properties have been explicitly defined.
 */
export type ProtobufInstanceOf<TProto extends ProtobufConstructor> = WeakOpaque<
    InstanceType<TProto>,
    TagOf<ProtobufEncodableOf<TProto>>
>;

/**
 * Tagged instance of a protobuf repeated message where all items have been explicitly defined.
 */
export type ProtobufArrayInstanceOf<TProto extends ProtobufConstructor> = WeakOpaque<
    InstanceType<TProto>[],
    TagOf<ProtobufEncodableOf<TProto>>
>;

/**
 * Tagged instance of a protobuf map where all properties have been explicitly defined.
 *
 * Note: Because protobufjs is a quality product, all keys are in a string representation.
 */
export type ProtobufMapInstanceOf<TProto extends ProtobufConstructor> = WeakOpaque<
    Record<string, ProtobufInstanceOf<TProto>>,
    TagOf<ProtobufEncodableOf<TProto>>
>;

/**
 * Finish an encoded protobuf message by copying it into the given array.
 *
 * @param writer Writer containing the encoded protobuf message.
 * @param array Array to copy the encoded message into.
 * @returns The subarray of `array` containing the encoded message.
 * @throws {Error} in case the array is too small.
 */
function finishInto(writer: Writer, array: Uint8Array): Uint8Array {
    if (writer.pos > array.byteLength) {
        throw new Error(`Underlying buffer too small for protobuf message of length ${writer.pos}`);
    }
    return writer.finishInto(array).subarray(0, writer.pos);
}

/**
 * Creates an encoder for a protobuf message and binds the protobuf's message data.
 *
 * This encoder type allows to request the byte length of the resulting message. Note that even
 * though the encoded data is cached, this **may** be an expensive operation. Encoding directly into
 * a large buffer is preferred.
 *
 * @param protobuf Protobuf message to be encoded.
 * @param data Protobuf message instance or property tuple.
 * @returns An encoder.
 */
export function encoder<TProto extends ProtobufConstructor>(
    protobuf: TProto,
    data: ProtobufInstanceOf<TProto> | EntireProtobufPropertiesOf<TProto>,
): LayerEncoder<ProtobufEncodableOf<TProto>> {
    let encoded: Uint8Array | undefined;
    function encode(array: Uint8Array | undefined): Uint8Array {
        if (array === undefined) {
            // Check if we calculcated the byte length before. If so, we just return the same
            // temporary buffer again.
            if (encoded !== undefined) {
                return encoded;
            }

            // We never calculcated the byte length, so we encode the data into a temporary buffer.
            encoded = protobuf.encode(data).finish();
            return encoded;
        }

        // Check if we calculcated the byte length before. If so, we need to copy the data from
        // the temporary buffer and return the written subarray.
        if (encoded !== undefined) {
            array.set(encoded);
            return array.subarray(0, encoded.byteLength);
        }

        // We never calculcated the byte length, so we encode the data and copy it into the final
        // buffer.
        return finishInto(protobuf.encode(data), array);
    }

    return {
        byteLength: () => encode(undefined).byteLength,
        encode,
    } as LayerEncoder<ProtobufEncodableOf<TProto>>;
}

/**
 * Creates a byte encoder for a protobuf message and binds the protobuf's message data.
 *
 * Prefer this over {@link encoder} if you just need a {@link ByteEncoder} and not a
 * {@link ByteLengthEncoder}.
 *
 * @param protobuf Protobuf message to be encoded.
 * @param data Protobuf message instance or property tuple.
 * @returns A byte encoder.
 */
export function byteEncoder<TProto extends ProtobufConstructor>(
    protobuf: TProto,
    data: ProtobufInstanceOf<TProto> | EntireProtobufPropertiesOf<TProto>,
): OpaquePick<LayerEncoder<ProtobufEncodableOf<TProto>>, 'encode'> {
    return {
        encode: (array) => finishInto(protobuf.encode(data), array),
    } as OpaquePick<LayerEncoder<ProtobufEncodableOf<TProto>>, 'encode'>;
}

/**
 * Validate input data for a protobuf message and construct it.
 *
 * This prevents property mismatches due to typos or when a property has been renamed in the
 * protocol.
 *
 * IMPORTANT: This only inspects the provided object on the first level!
 */
export function creator<TProto extends ProtobufConstructor>(
    protobuf: TProto,
    data: readonly EntireProtobufPropertiesOf<TProto>[],
): ProtobufArrayInstanceOf<TProto>;
export function creator<TProto extends ProtobufConstructor>(
    protobuf: TProto,
    data: EntireProtobufPropertiesOf<TProto>,
): ProtobufInstanceOf<TProto>;
export function creator<TProto extends ProtobufConstructor>(
    protobuf: TProto,
    data: unknown,
): unknown {
    return data;
}

/**
 * Validate input data for a protobuf map and construct it.
 *
 * This prevents property mismatches due to typos or when a property has been renamed in the
 * protocol.
 *
 * IMPORTANT: This only inspects the provided object on the first level!
 */
export function creatorForMap<TProto extends ProtobufConstructor>(
    protobuf: TProto,
    map:
        | readonly [string, ProtobufInstanceOf<TProto>][]
        | ReadonlyMap<string, ProtobufInstanceOf<TProto>>,
): ProtobufMapInstanceOf<TProto> {
    return Object.fromEntries(map) as ProtobufMapInstanceOf<TProto>;
}

/**
 * Create a valita object schema for a protobuf message, guaranteeing that the schema parses all
 * properties available on the protobuf message.
 *
 * This prevents property mismatches due to typos or when a property has been renamed in the
 * protocol.
 *
 * IMPORTANT: This only inspects the provided object on the first level!
 */
export function validator<
    TProto extends ProtobufConstructor,
    TSchema extends
        | v.ObjectType<
              Record<
                  ProtobufPropertyKeys<NonNullable<ConstructorParameters<TProto>[0]>>,
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  any
              >
          >
        | v.Type<
              Record<
                  ProtobufPropertyKeys<NonNullable<ConstructorParameters<TProto>[0]>>,
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  any
              >
          >
        | Record<
              ProtobufPropertyKeys<NonNullable<ConstructorParameters<TProto>[0]>>,
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              any
          >,
>(protobuf: TProto, schema: TSchema): TSchema {
    return schema;
}

/**
 * Matches a protobuf message that is absent, regardless of whether protobufjs represents it as
 * `null` or as `undefined`.
 */
export const NULL_OR_UNDEFINED_SCHEMA = v.union(v.null(), v.undefined()).map(() => undefined);

/** Validates {@link common.Unit}. */
export const UNIT_SCHEMA = validator(common.Unit, v.object({}));
