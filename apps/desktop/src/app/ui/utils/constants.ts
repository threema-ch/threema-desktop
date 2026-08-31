/** The maximum size of a group name in bytes. */
export const MAX_GROUP_NAME_BYTES = 256;
/** The maximum size of a contact name in bytes. */
export const MAX_CONTACT_NAME_BYTES = 256;
/**
 * The maximum size of a poll in bytes. The protocol actually defines the limit at 6000 bytes but
 * since we cannot accurately calculate the size of a poll in the frontend, we give it some leeway.
 */
export const MAX_POLL_SIZE_BYTES = 5500;
/** The maximum size of a poll (choice) description in bytes. */
export const MAX_POLL_DESCRIPTION_SIZE_BYTES = 256;
/** The maximum number of receiver previews shown in the `ReceiverPreviewList`. */
export const MAX_LAZY_RECEIVER_PREVIEWS = 80;
/** The output quality (0.0 for lowest quality, 1.0 for highest quality). */
export const PROFILE_PICTURE_DOWNSIZE_QUALITY = 0.8;
/** The output size (square) in pixel. */
export const PROFILE_PICTURE_EXPORT_SIZE = 512;
