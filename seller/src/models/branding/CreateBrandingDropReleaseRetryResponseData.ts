import { CreateBrandingDropResponseDataDrop, CreateBrandingDropResponseDataDropFromJSON, CreateBrandingDropResponseDataDropToJSON } from './CreateBrandingDropResponseDataDrop.ts';
export interface CreateBrandingDropReleaseRetryResponseData {
	sent: number;
	drop: CreateBrandingDropResponseDataDrop;
}
export function CreateBrandingDropReleaseRetryResponseDataFromJSON(json: any): CreateBrandingDropReleaseRetryResponseData {
	return CreateBrandingDropReleaseRetryResponseDataFromJSONTyped(json, false);
}
export function CreateBrandingDropReleaseRetryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropReleaseRetryResponseData {
	if (json == null) return json;
	return {
		'sent': json['sent'],
		'drop': CreateBrandingDropResponseDataDropFromJSON(json['drop']),
	};
}
export function CreateBrandingDropReleaseRetryResponseDataToJSON(value?: CreateBrandingDropReleaseRetryResponseData | null): any {
	if (value == null) return value;
	return {
		'sent': value.sent,
		'drop': CreateBrandingDropResponseDataDropToJSON(value.drop),
	};
}
