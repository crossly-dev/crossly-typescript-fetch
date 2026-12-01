import { CreateWorldExperienceAlertAckResponseData, CreateWorldExperienceAlertAckResponseDataFromJSON, CreateWorldExperienceAlertAckResponseDataToJSON } from './CreateWorldExperienceAlertAckResponseData.ts';
export interface CreateWorldExperienceAlertAckResponse {
	data: CreateWorldExperienceAlertAckResponseData;
}
export function CreateWorldExperienceAlertAckResponseFromJSON(json: any): CreateWorldExperienceAlertAckResponse {
	return CreateWorldExperienceAlertAckResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceAlertAckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAlertAckResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceAlertAckResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceAlertAckResponseToJSON(value?: CreateWorldExperienceAlertAckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceAlertAckResponseDataToJSON(value.data),
	};
}
