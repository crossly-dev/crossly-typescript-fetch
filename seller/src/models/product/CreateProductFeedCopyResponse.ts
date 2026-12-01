import { CreateDetectedEventRuleCopyResponseDataSkipped, CreateDetectedEventRuleCopyResponseDataSkippedFromJSON, CreateDetectedEventRuleCopyResponseDataSkippedToJSON } from '../detected/CreateDetectedEventRuleCopyResponseDataSkipped.ts';
import { CreateProductFeedCopyResponseCreated, CreateProductFeedCopyResponseCreatedFromJSON, CreateProductFeedCopyResponseCreatedToJSON } from './CreateProductFeedCopyResponseCreated.ts';
export interface CreateProductFeedCopyResponse {
	created: Array<CreateProductFeedCopyResponseCreated>;
	skipped: Array<CreateDetectedEventRuleCopyResponseDataSkipped>;
}
export function CreateProductFeedCopyResponseFromJSON(json: any): CreateProductFeedCopyResponse {
	return CreateProductFeedCopyResponseFromJSONTyped(json, false);
}
export function CreateProductFeedCopyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyResponse {
	if (json == null) return json;
	return {
		'created': ((json['created'] as Array<any>).map(CreateProductFeedCopyResponseCreatedFromJSON)),
		'skipped': ((json['skipped'] as Array<any>).map(CreateDetectedEventRuleCopyResponseDataSkippedFromJSON)),
	};
}
export function CreateProductFeedCopyResponseToJSON(value?: CreateProductFeedCopyResponse | null): any {
	if (value == null) return value;
	return {
		'created': ((value.created as Array<any>).map(CreateProductFeedCopyResponseCreatedToJSON)),
		'skipped': ((value.skipped as Array<any>).map(CreateDetectedEventRuleCopyResponseDataSkippedToJSON)),
	};
}
