import { CreateWorldMeSubscriptionPrivateServerCodeResponseData, CreateWorldMeSubscriptionPrivateServerCodeResponseDataFromJSON, CreateWorldMeSubscriptionPrivateServerCodeResponseDataToJSON } from './CreateWorldMeSubscriptionPrivateServerCodeResponseData.ts';
export interface CreateWorldMeSubscriptionPrivateServerCodeResponse {
	data: CreateWorldMeSubscriptionPrivateServerCodeResponseData;
}
export function CreateWorldMeSubscriptionPrivateServerCodeResponseFromJSON(json: any): CreateWorldMeSubscriptionPrivateServerCodeResponse {
	return CreateWorldMeSubscriptionPrivateServerCodeResponseFromJSONTyped(json, false);
}
export function CreateWorldMeSubscriptionPrivateServerCodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMeSubscriptionPrivateServerCodeResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldMeSubscriptionPrivateServerCodeResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldMeSubscriptionPrivateServerCodeResponseToJSON(value?: CreateWorldMeSubscriptionPrivateServerCodeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldMeSubscriptionPrivateServerCodeResponseDataToJSON(value.data),
	};
}
