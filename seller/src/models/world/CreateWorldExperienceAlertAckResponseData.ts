export interface CreateWorldExperienceAlertAckResponseData {
	id: string;
	acknowledgedAt: string;
}
export function CreateWorldExperienceAlertAckResponseDataFromJSON(json: any): CreateWorldExperienceAlertAckResponseData {
	return CreateWorldExperienceAlertAckResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceAlertAckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAlertAckResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'acknowledgedAt': json['acknowledgedAt'],
	};
}
export function CreateWorldExperienceAlertAckResponseDataToJSON(value?: CreateWorldExperienceAlertAckResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'acknowledgedAt': value.acknowledgedAt,
	};
}
