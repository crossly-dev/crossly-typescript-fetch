export interface CreateVaultMarketOptionComboRequestLegs {
	contractId: string;
	side: CreateVaultMarketOptionComboRequestLegsSideEnum;
	ratio?: number;
}
export enum CreateVaultMarketOptionComboRequestLegsSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function CreateVaultMarketOptionComboRequestLegsFromJSON(json: any): CreateVaultMarketOptionComboRequestLegs {
	return CreateVaultMarketOptionComboRequestLegsFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionComboRequestLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionComboRequestLegs {
	if (json == null) return json;
	return {
		'contractId': json['contractId'],
		'side': json['side'],
		'ratio': json['ratio'] ?? undefined,
	};
}
export function CreateVaultMarketOptionComboRequestLegsToJSON(value?: CreateVaultMarketOptionComboRequestLegs | null): any {
	if (value == null) return value;
	return {
		'contractId': value.contractId,
		'side': value.side,
		'ratio': value.ratio,
	};
}
