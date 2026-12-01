export interface CreateVaultMarketOptionRollRequest {
	fromContractId: string;
	toContractId: string;
	limitNetCents: number;
	quantity?: number | null;
	tif?: CreateVaultMarketOptionRollRequestTifEnum;
	expiresAt?: string | null;
	subaccountId?: string | null;
	practice?: boolean;
}
export enum CreateVaultMarketOptionRollRequestTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc'
}
export function CreateVaultMarketOptionRollRequestFromJSON(json: any): CreateVaultMarketOptionRollRequest {
	return CreateVaultMarketOptionRollRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionRollRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionRollRequest {
	if (json == null) return json;
	return {
		'fromContractId': json['fromContractId'],
		'toContractId': json['toContractId'],
		'limitNetCents': json['limitNetCents'],
		'quantity': json['quantity'] ?? undefined,
		'tif': json['tif'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'subaccountId': json['subaccountId'] ?? undefined,
		'practice': json['practice'] ?? undefined,
	};
}
export function CreateVaultMarketOptionRollRequestToJSON(value?: CreateVaultMarketOptionRollRequest | null): any {
	if (value == null) return value;
	return {
		'fromContractId': value.fromContractId,
		'toContractId': value.toContractId,
		'limitNetCents': value.limitNetCents,
		'quantity': value.quantity,
		'tif': value.tif,
		'expiresAt': value.expiresAt,
		'subaccountId': value.subaccountId,
		'practice': value.practice,
	};
}
