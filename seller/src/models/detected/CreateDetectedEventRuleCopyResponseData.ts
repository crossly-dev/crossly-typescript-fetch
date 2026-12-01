import { CreateDetectedEventRuleCopyResponseDataCopied, CreateDetectedEventRuleCopyResponseDataCopiedFromJSON, CreateDetectedEventRuleCopyResponseDataCopiedToJSON } from './CreateDetectedEventRuleCopyResponseDataCopied.ts';
import { CreateDetectedEventRuleCopyResponseDataSkipped, CreateDetectedEventRuleCopyResponseDataSkippedFromJSON, CreateDetectedEventRuleCopyResponseDataSkippedToJSON } from './CreateDetectedEventRuleCopyResponseDataSkipped.ts';
export interface CreateDetectedEventRuleCopyResponseData {
	copied: Array<CreateDetectedEventRuleCopyResponseDataCopied>;
	skipped: Array<CreateDetectedEventRuleCopyResponseDataSkipped>;
}
export function CreateDetectedEventRuleCopyResponseDataFromJSON(json: any): CreateDetectedEventRuleCopyResponseData {
	return CreateDetectedEventRuleCopyResponseDataFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleCopyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleCopyResponseData {
	if (json == null) return json;
	return {
		'copied': ((json['copied'] as Array<any>).map(CreateDetectedEventRuleCopyResponseDataCopiedFromJSON)),
		'skipped': ((json['skipped'] as Array<any>).map(CreateDetectedEventRuleCopyResponseDataSkippedFromJSON)),
	};
}
export function CreateDetectedEventRuleCopyResponseDataToJSON(value?: CreateDetectedEventRuleCopyResponseData | null): any {
	if (value == null) return value;
	return {
		'copied': ((value.copied as Array<any>).map(CreateDetectedEventRuleCopyResponseDataCopiedToJSON)),
		'skipped': ((value.skipped as Array<any>).map(CreateDetectedEventRuleCopyResponseDataSkippedToJSON)),
	};
}
