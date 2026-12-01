import { CreateMarketingSubscriberImportResponseData, CreateMarketingSubscriberImportResponseDataFromJSON, CreateMarketingSubscriberImportResponseDataToJSON } from './CreateMarketingSubscriberImportResponseData.ts';
export interface CreateMarketingSubscriberImportResponse {
	data: CreateMarketingSubscriberImportResponseData;
}
export function CreateMarketingSubscriberImportResponseFromJSON(json: any): CreateMarketingSubscriberImportResponse {
	return CreateMarketingSubscriberImportResponseFromJSONTyped(json, false);
}
export function CreateMarketingSubscriberImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSubscriberImportResponse {
	if (json == null) return json;
	return {
		'data': CreateMarketingSubscriberImportResponseDataFromJSON(json['data']),
	};
}
export function CreateMarketingSubscriberImportResponseToJSON(value?: CreateMarketingSubscriberImportResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateMarketingSubscriberImportResponseDataToJSON(value.data),
	};
}
