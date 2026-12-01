import { CreateWorldExperienceActivityRevertResponseDataRejected, CreateWorldExperienceActivityRevertResponseDataRejectedFromJSON, CreateWorldExperienceActivityRevertResponseDataRejectedToJSON } from './CreateWorldExperienceActivityRevertResponseDataRejected.ts';
import { ListWorldExperienceActivityItem, ListWorldExperienceActivityItemFromJSON, ListWorldExperienceActivityItemToJSON } from './ListWorldExperienceActivityItem.ts';
export interface CreateWorldExperienceActivityRevertResponseData {
	activity: ListWorldExperienceActivityItem;
	applied: number;
	rejected: Array<CreateWorldExperienceActivityRevertResponseDataRejected>;
}
export function CreateWorldExperienceActivityRevertResponseDataFromJSON(json: any): CreateWorldExperienceActivityRevertResponseData {
	return CreateWorldExperienceActivityRevertResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceActivityRevertResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceActivityRevertResponseData {
	if (json == null) return json;
	return {
		'activity': ListWorldExperienceActivityItemFromJSON(json['activity']),
		'applied': json['applied'],
		'rejected': ((json['rejected'] as Array<any>).map(CreateWorldExperienceActivityRevertResponseDataRejectedFromJSON)),
	};
}
export function CreateWorldExperienceActivityRevertResponseDataToJSON(value?: CreateWorldExperienceActivityRevertResponseData | null): any {
	if (value == null) return value;
	return {
		'activity': ListWorldExperienceActivityItemToJSON(value.activity),
		'applied': value.applied,
		'rejected': ((value.rejected as Array<any>).map(CreateWorldExperienceActivityRevertResponseDataRejectedToJSON)),
	};
}
