import { GetVaultMarketTcaResponseOptionsFills, GetVaultMarketTcaResponseOptionsFillsFromJSON, GetVaultMarketTcaResponseOptionsFillsToJSON } from './GetVaultMarketTcaResponseOptionsFills.ts';
export interface GetVaultMarketTcaResponseOptions {
	fills: Array<GetVaultMarketTcaResponseOptionsFills>;
	avgSlippageVsDailyBps?: number | null;
	note: string;
}
export function GetVaultMarketTcaResponseOptionsFromJSON(json: any): GetVaultMarketTcaResponseOptions {
	return GetVaultMarketTcaResponseOptionsFromJSONTyped(json, false);
}
export function GetVaultMarketTcaResponseOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaResponseOptions {
	if (json == null) return json;
	return {
		'fills': ((json['fills'] as Array<any>).map(GetVaultMarketTcaResponseOptionsFillsFromJSON)),
		'avgSlippageVsDailyBps': json['avgSlippageVsDailyBps'] ?? undefined,
		'note': json['note'],
	};
}
export function GetVaultMarketTcaResponseOptionsToJSON(value?: GetVaultMarketTcaResponseOptions | null): any {
	if (value == null) return value;
	return {
		'fills': ((value.fills as Array<any>).map(GetVaultMarketTcaResponseOptionsFillsToJSON)),
		'avgSlippageVsDailyBps': value.avgSlippageVsDailyBps,
		'note': value.note,
	};
}
