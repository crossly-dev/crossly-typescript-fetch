export interface CreateVaultMarketOptionCoveredCallRequest {
	vaultItemId: string;
	contractId: string;
	quantity?: number;
	quoteMode?: CreateVaultMarketOptionCoveredCallRequestQuoteModeEnum;
	priceCents?: number;
	iv?: number;
	tif?: CreateVaultMarketOptionCoveredCallRequestTifEnum;
	expiresAt?: string | null;
	termsVersion?: string | null;
}
export enum CreateVaultMarketOptionCoveredCallRequestQuoteModeEnum {
	Price = 'price',
	Iv = 'iv'
}/**
*/
export enum CreateVaultMarketOptionCoveredCallRequestTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc'
}
export function CreateVaultMarketOptionCoveredCallRequestFromJSON(json: any): CreateVaultMarketOptionCoveredCallRequest {
	return CreateVaultMarketOptionCoveredCallRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionCoveredCallRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionCoveredCallRequest {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'contractId': json['contractId'],
		'quantity': json['quantity'] ?? undefined,
		'quoteMode': json['quoteMode'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'iv': json['iv'] ?? undefined,
		'tif': json['tif'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'termsVersion': json['termsVersion'] ?? undefined,
	};
}
export function CreateVaultMarketOptionCoveredCallRequestToJSON(value?: CreateVaultMarketOptionCoveredCallRequest | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'contractId': value.contractId,
		'quantity': value.quantity,
		'quoteMode': value.quoteMode,
		'priceCents': value.priceCents,
		'iv': value.iv,
		'tif': value.tif,
		'expiresAt': value.expiresAt,
		'termsVersion': value.termsVersion,
	};
}
