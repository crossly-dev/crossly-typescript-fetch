export interface CreateWorldCollaborationDeclineResponseData {
	declined: boolean;
}
export function CreateWorldCollaborationDeclineResponseDataFromJSON(json: any): CreateWorldCollaborationDeclineResponseData {
	return CreateWorldCollaborationDeclineResponseDataFromJSONTyped(json, false);
}
export function CreateWorldCollaborationDeclineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCollaborationDeclineResponseData {
	if (json == null) return json;
	return {
		'declined': json['declined'],
	};
}
export function CreateWorldCollaborationDeclineResponseDataToJSON(value?: CreateWorldCollaborationDeclineResponseData | null): any {
	if (value == null) return value;
	return {
		'declined': value.declined,
	};
}
