export interface CreateWorldExperienceActivityRevertResponseDataRejected {
	index: number;
	reason: string;
	message: string;
}
export function CreateWorldExperienceActivityRevertResponseDataRejectedFromJSON(json: any): CreateWorldExperienceActivityRevertResponseDataRejected {
	return CreateWorldExperienceActivityRevertResponseDataRejectedFromJSONTyped(json, false);
}
export function CreateWorldExperienceActivityRevertResponseDataRejectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceActivityRevertResponseDataRejected {
	if (json == null) return json;
	return {
		'index': json['index'],
		'reason': json['reason'],
		'message': json['message'],
	};
}
export function CreateWorldExperienceActivityRevertResponseDataRejectedToJSON(value?: CreateWorldExperienceActivityRevertResponseDataRejected | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
		'reason': value.reason,
		'message': value.message,
	};
}
