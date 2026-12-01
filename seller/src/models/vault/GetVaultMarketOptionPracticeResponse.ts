import { GetVaultMarketOptionPracticeResponsePositions, GetVaultMarketOptionPracticeResponsePositionsFromJSON, GetVaultMarketOptionPracticeResponsePositionsToJSON } from './GetVaultMarketOptionPracticeResponsePositions.ts';
export interface GetVaultMarketOptionPracticeResponse {
	practice: boolean;
	cashCents: number;
	startingCents: number;
	equityCents: number;
	pnlCents: number;
	positions: Array<GetVaultMarketOptionPracticeResponsePositions>;
}
export function GetVaultMarketOptionPracticeResponseFromJSON(json: any): GetVaultMarketOptionPracticeResponse {
	return GetVaultMarketOptionPracticeResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionPracticeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionPracticeResponse {
	if (json == null) return json;
	return {
		'practice': json['practice'],
		'cashCents': json['cashCents'],
		'startingCents': json['startingCents'],
		'equityCents': json['equityCents'],
		'pnlCents': json['pnlCents'],
		'positions': ((json['positions'] as Array<any>).map(GetVaultMarketOptionPracticeResponsePositionsFromJSON)),
	};
}
export function GetVaultMarketOptionPracticeResponseToJSON(value?: GetVaultMarketOptionPracticeResponse | null): any {
	if (value == null) return value;
	return {
		'practice': value.practice,
		'cashCents': value.cashCents,
		'startingCents': value.startingCents,
		'equityCents': value.equityCents,
		'pnlCents': value.pnlCents,
		'positions': ((value.positions as Array<any>).map(GetVaultMarketOptionPracticeResponsePositionsToJSON)),
	};
}
