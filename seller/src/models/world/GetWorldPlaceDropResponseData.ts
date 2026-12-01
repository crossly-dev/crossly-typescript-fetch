import { exists } from '../../runtime.ts';
import { GetWorldPlaceDropResponseDataDrop, GetWorldPlaceDropResponseDataDropFromJSON, GetWorldPlaceDropResponseDataDropToJSON } from './GetWorldPlaceDropResponseDataDrop.ts';
export interface GetWorldPlaceDropResponseData {
	drop?: GetWorldPlaceDropResponseDataDrop | null;
	waiting: number;
}
export function GetWorldPlaceDropResponseDataFromJSON(json: any): GetWorldPlaceDropResponseData {
	return GetWorldPlaceDropResponseDataFromJSONTyped(json, false);
}
export function GetWorldPlaceDropResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceDropResponseData {
	if (json == null) return json;
	return {
		'drop': !exists(json, 'drop') ? undefined : GetWorldPlaceDropResponseDataDropFromJSON(json['drop']),
		'waiting': json['waiting'],
	};
}
export function GetWorldPlaceDropResponseDataToJSON(value?: GetWorldPlaceDropResponseData | null): any {
	if (value == null) return value;
	return {
		'drop': GetWorldPlaceDropResponseDataDropToJSON(value.drop),
		'waiting': value.waiting,
	};
}
