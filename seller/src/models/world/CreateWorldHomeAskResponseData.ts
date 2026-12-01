export interface CreateWorldHomeAskResponseData {
	sent: CreateWorldHomeAskResponseDataSentEnum;
}
export enum CreateWorldHomeAskResponseDataSentEnum {
	Message = 'message',
	Notice = 'notice'
}
export function CreateWorldHomeAskResponseDataFromJSON(json: any): CreateWorldHomeAskResponseData {
	return CreateWorldHomeAskResponseDataFromJSONTyped(json, false);
}
export function CreateWorldHomeAskResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeAskResponseData {
	if (json == null) return json;
	return {
		'sent': json['sent'],
	};
}
export function CreateWorldHomeAskResponseDataToJSON(value?: CreateWorldHomeAskResponseData | null): any {
	if (value == null) return value;
	return {
		'sent': value.sent,
	};
}
