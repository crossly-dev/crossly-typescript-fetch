export interface GetVaultMarketDcmOptionsInputResponseVol {
	volBps?: number | null;
	basis?: GetVaultMarketDcmOptionsInputResponseVolBasisEnum;
	annualisedVolBps?: number | null;
	desmoothedVolBps?: number | null;
	desmoothingPhi?: number | null;
	n: number;
	insufficient: boolean;
	reason?: string | null;
	firstWeek?: string | null;
	lastWeek?: string | null;
}
export enum GetVaultMarketDcmOptionsInputResponseVolBasisEnum {
	Raw = 'raw',
	Desmoothed = 'desmoothed'
}
export function GetVaultMarketDcmOptionsInputResponseVolFromJSON(json: any): GetVaultMarketDcmOptionsInputResponseVol {
	return GetVaultMarketDcmOptionsInputResponseVolFromJSONTyped(json, false);
}
export function GetVaultMarketDcmOptionsInputResponseVolFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponseVol {
	if (json == null) return json;
	return {
		'volBps': json['volBps'] ?? undefined,
		'basis': json['basis'] ?? undefined,
		'annualisedVolBps': json['annualisedVolBps'] ?? undefined,
		'desmoothedVolBps': json['desmoothedVolBps'] ?? undefined,
		'desmoothingPhi': json['desmoothingPhi'] ?? undefined,
		'n': json['n'],
		'insufficient': json['insufficient'],
		'reason': json['reason'] ?? undefined,
		'firstWeek': json['firstWeek'] ?? undefined,
		'lastWeek': json['lastWeek'] ?? undefined,
	};
}
export function GetVaultMarketDcmOptionsInputResponseVolToJSON(value?: GetVaultMarketDcmOptionsInputResponseVol | null): any {
	if (value == null) return value;
	return {
		'volBps': value.volBps,
		'basis': value.basis,
		'annualisedVolBps': value.annualisedVolBps,
		'desmoothedVolBps': value.desmoothedVolBps,
		'desmoothingPhi': value.desmoothingPhi,
		'n': value.n,
		'insufficient': value.insufficient,
		'reason': value.reason,
		'firstWeek': value.firstWeek,
		'lastWeek': value.lastWeek,
	};
}
