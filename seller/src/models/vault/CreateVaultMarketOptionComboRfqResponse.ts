export interface CreateVaultMarketOptionComboRfqResponse {
	id: string;
	comboKey: string;
	side: CreateVaultMarketOptionComboRfqResponseSideEnum;
	expiresAt: string;
	invited: number;
}
export enum CreateVaultMarketOptionComboRfqResponseSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function CreateVaultMarketOptionComboRfqResponseFromJSON(json: any): CreateVaultMarketOptionComboRfqResponse {
	return CreateVaultMarketOptionComboRfqResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionComboRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionComboRfqResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'comboKey': json['comboKey'],
		'side': json['side'],
		'expiresAt': json['expiresAt'],
		'invited': json['invited'],
	};
}
export function CreateVaultMarketOptionComboRfqResponseToJSON(value?: CreateVaultMarketOptionComboRfqResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'comboKey': value.comboKey,
		'side': value.side,
		'expiresAt': value.expiresAt,
		'invited': value.invited,
	};
}
