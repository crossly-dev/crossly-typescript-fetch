import { CreatePassportDraftCaptureLinkResponseData, CreatePassportDraftCaptureLinkResponseDataFromJSON, CreatePassportDraftCaptureLinkResponseDataToJSON } from './CreatePassportDraftCaptureLinkResponseData.ts';
export interface CreatePassportDraftCaptureLinkResponse {
	data: CreatePassportDraftCaptureLinkResponseData;
}
export function CreatePassportDraftCaptureLinkResponseFromJSON(json: any): CreatePassportDraftCaptureLinkResponse {
	return CreatePassportDraftCaptureLinkResponseFromJSONTyped(json, false);
}
export function CreatePassportDraftCaptureLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportDraftCaptureLinkResponse {
	if (json == null) return json;
	return {
		'data': CreatePassportDraftCaptureLinkResponseDataFromJSON(json['data']),
	};
}
export function CreatePassportDraftCaptureLinkResponseToJSON(value?: CreatePassportDraftCaptureLinkResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePassportDraftCaptureLinkResponseDataToJSON(value.data),
	};
}
