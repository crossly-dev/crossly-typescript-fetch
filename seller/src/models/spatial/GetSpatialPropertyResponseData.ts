import { GetSpatialPropertyResponseDataDeeds, GetSpatialPropertyResponseDataDeedsFromJSON, GetSpatialPropertyResponseDataDeedsToJSON } from './GetSpatialPropertyResponseDataDeeds.ts';
import { GetSpatialPropertyResponseDataTenancies, GetSpatialPropertyResponseDataTenanciesFromJSON, GetSpatialPropertyResponseDataTenanciesToJSON } from './GetSpatialPropertyResponseDataTenancies.ts';
export interface GetSpatialPropertyResponseData {
	enabled: boolean;
	deeds: Array<GetSpatialPropertyResponseDataDeeds>;
	tenancies: Array<GetSpatialPropertyResponseDataTenancies>;
}
export function GetSpatialPropertyResponseDataFromJSON(json: any): GetSpatialPropertyResponseData {
	return GetSpatialPropertyResponseDataFromJSONTyped(json, false);
}
export function GetSpatialPropertyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPropertyResponseData {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'deeds': ((json['deeds'] as Array<any>).map(GetSpatialPropertyResponseDataDeedsFromJSON)),
		'tenancies': ((json['tenancies'] as Array<any>).map(GetSpatialPropertyResponseDataTenanciesFromJSON)),
	};
}
export function GetSpatialPropertyResponseDataToJSON(value?: GetSpatialPropertyResponseData | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'deeds': ((value.deeds as Array<any>).map(GetSpatialPropertyResponseDataDeedsToJSON)),
		'tenancies': ((value.tenancies as Array<any>).map(GetSpatialPropertyResponseDataTenanciesToJSON)),
	};
}
