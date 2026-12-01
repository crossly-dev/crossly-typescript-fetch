import { GetWorldExperienceSplitResponseDataCurrentShares, GetWorldExperienceSplitResponseDataCurrentSharesFromJSON, GetWorldExperienceSplitResponseDataCurrentSharesToJSON } from './GetWorldExperienceSplitResponseDataCurrentShares.ts';
export interface GetWorldExperienceSplitResponseDataCurrent {
	version: number;
	shares: Array<GetWorldExperienceSplitResponseDataCurrentShares>;
	effectiveAt: string;
	announcedAt: string;
}
export function GetWorldExperienceSplitResponseDataCurrentFromJSON(json: any): GetWorldExperienceSplitResponseDataCurrent {
	return GetWorldExperienceSplitResponseDataCurrentFromJSONTyped(json, false);
}
export function GetWorldExperienceSplitResponseDataCurrentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceSplitResponseDataCurrent {
	if (json == null) return json;
	return {
		'version': json['version'],
		'shares': ((json['shares'] as Array<any>).map(GetWorldExperienceSplitResponseDataCurrentSharesFromJSON)),
		'effectiveAt': json['effectiveAt'],
		'announcedAt': json['announcedAt'],
	};
}
export function GetWorldExperienceSplitResponseDataCurrentToJSON(value?: GetWorldExperienceSplitResponseDataCurrent | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'shares': ((value.shares as Array<any>).map(GetWorldExperienceSplitResponseDataCurrentSharesToJSON)),
		'effectiveAt': value.effectiveAt,
		'announcedAt': value.announcedAt,
	};
}
