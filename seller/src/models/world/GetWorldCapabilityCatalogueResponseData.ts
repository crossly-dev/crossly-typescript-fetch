import { GetWorldCapabilityCatalogueResponseDataKinds, GetWorldCapabilityCatalogueResponseDataKindsFromJSON, GetWorldCapabilityCatalogueResponseDataKindsToJSON } from './GetWorldCapabilityCatalogueResponseDataKinds.ts';
export interface GetWorldCapabilityCatalogueResponseData {
	spec: string;
	kinds: Array<GetWorldCapabilityCatalogueResponseDataKinds>;
}
export function GetWorldCapabilityCatalogueResponseDataFromJSON(json: any): GetWorldCapabilityCatalogueResponseData {
	return GetWorldCapabilityCatalogueResponseDataFromJSONTyped(json, false);
}
export function GetWorldCapabilityCatalogueResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityCatalogueResponseData {
	if (json == null) return json;
	return {
		'spec': json['spec'],
		'kinds': ((json['kinds'] as Array<any>).map(GetWorldCapabilityCatalogueResponseDataKindsFromJSON)),
	};
}
export function GetWorldCapabilityCatalogueResponseDataToJSON(value?: GetWorldCapabilityCatalogueResponseData | null): any {
	if (value == null) return value;
	return {
		'spec': value.spec,
		'kinds': ((value.kinds as Array<any>).map(GetWorldCapabilityCatalogueResponseDataKindsToJSON)),
	};
}
