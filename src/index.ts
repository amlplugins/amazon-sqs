/**
 * @amlplugins/amazon-sqs
 *
 * Thin namespaced re-export of the native @aws-sdk/client-sqs SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Amazon SQS — standard and FIFO queues, dead-letter queues, long polling, message attributes.
 */

import * as _sdk from "@aws-sdk/client-sqs";
export * from "@aws-sdk/client-sqs";
export { _sdk as sdk };
export default _sdk;
