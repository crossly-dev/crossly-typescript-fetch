import { CreateWorldExperienceNotificationResponseDataResults, CreateWorldExperienceNotificationResponseDataResultsFromJSON, CreateWorldExperienceNotificationResponseDataResultsToJSON } from './CreateWorldExperienceNotificationResponseDataResults.ts';
export interface CreateWorldExperienceNotificationResponseData {
	results: Array<CreateWorldExperienceNotificationResponseDataResults>;
	sent: number;
	suppressed: number;
}
export function CreateWorldExperienceNotificationResponseDataFromJSON(json: any): CreateWorldExperienceNotificationResponseData {
	return CreateWorldExperienceNotificationResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceNotificationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceNotificationResponseData {
	if (json == null) return json;
	return {
		'results': ((json['results'] as Array<any>).map(CreateWorldExperienceNotificationResponseDataResultsFromJSON)),
		'sent': json['sent'],
		'suppressed': json['suppressed'],
	};
}
export function CreateWorldExperienceNotificationResponseDataToJSON(value?: CreateWorldExperienceNotificationResponseData | null): any {
	if (value == null) return value;
	return {
		'results': ((value.results as Array<any>).map(CreateWorldExperienceNotificationResponseDataResultsToJSON)),
		'sent': value.sent,
		'suppressed': value.suppressed,
	};
}
