import { GetRentalResponseDataCancellationTiers, GetRentalResponseDataCancellationTiersFromJSON, GetRentalResponseDataCancellationTiersToJSON } from './GetRentalResponseDataCancellationTiers.ts';
export interface GetRentalResponseDataCancellation {
	preset: GetRentalResponseDataCancellationPresetEnum;
	tiers: Array<GetRentalResponseDataCancellationTiers>;
}
export enum GetRentalResponseDataCancellationPresetEnum {
	Custom = 'custom',
	Moderate = 'moderate',
	Strict = 'strict',
	Flexible = 'flexible'
}
export function GetRentalResponseDataCancellationFromJSON(json: any): GetRentalResponseDataCancellation {
	return GetRentalResponseDataCancellationFromJSONTyped(json, false);
}
export function GetRentalResponseDataCancellationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseDataCancellation {
	if (json == null) return json;
	return {
		'preset': json['preset'],
		'tiers': ((json['tiers'] as Array<any>).map(GetRentalResponseDataCancellationTiersFromJSON)),
	};
}
export function GetRentalResponseDataCancellationToJSON(value?: GetRentalResponseDataCancellation | null): any {
	if (value == null) return value;
	return {
		'preset': value.preset,
		'tiers': ((value.tiers as Array<any>).map(GetRentalResponseDataCancellationTiersToJSON)),
	};
}
