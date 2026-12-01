import { CreateVariationGroupGenerateRequestOptions, CreateVariationGroupGenerateRequestOptionsFromJSON, CreateVariationGroupGenerateRequestOptionsToJSON } from './CreateVariationGroupGenerateRequestOptions.ts';
export interface CreateVariationGroupGenerateRequest {
	sourceListingId: string;
	axisName: string;
	sourceValue: string;
	options: Array<CreateVariationGroupGenerateRequestOptions>;
}
export function CreateVariationGroupGenerateRequestFromJSON(json: any): CreateVariationGroupGenerateRequest {
	return CreateVariationGroupGenerateRequestFromJSONTyped(json, false);
}
export function CreateVariationGroupGenerateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateRequest {
	if (json == null) return json;
	return {
		'sourceListingId': json['sourceListingId'],
		'axisName': json['axisName'],
		'sourceValue': json['sourceValue'],
		'options': ((json['options'] as Array<any>).map(CreateVariationGroupGenerateRequestOptionsFromJSON)),
	};
}
export function CreateVariationGroupGenerateRequestToJSON(value?: CreateVariationGroupGenerateRequest | null): any {
	if (value == null) return value;
	return {
		'sourceListingId': value.sourceListingId,
		'axisName': value.axisName,
		'sourceValue': value.sourceValue,
		'options': ((value.options as Array<any>).map(CreateVariationGroupGenerateRequestOptionsToJSON)),
	};
}
