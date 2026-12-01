import { GetToolboxPurchaseResponseDataAsset, GetToolboxPurchaseResponseDataAssetFromJSON, GetToolboxPurchaseResponseDataAssetToJSON } from './GetToolboxPurchaseResponseDataAsset.ts';
export interface GetToolboxPurchaseResponseData {
	id: string;
	status: string;
	asset: GetToolboxPurchaseResponseDataAsset;
	priceCents: number;
	taxCents: number;
	totalCents: number;
	currency: string;
	authorSharePct: number;
	licence: string;
	expiresAt: string;
	paidAt?: string | null;
	refundableUntil?: string | null;
	checkoutPath: string;
	checkoutUrl: string;
}
export function GetToolboxPurchaseResponseDataFromJSON(json: any): GetToolboxPurchaseResponseData {
	return GetToolboxPurchaseResponseDataFromJSONTyped(json, false);
}
export function GetToolboxPurchaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxPurchaseResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'asset': GetToolboxPurchaseResponseDataAssetFromJSON(json['asset']),
		'priceCents': json['priceCents'],
		'taxCents': json['taxCents'],
		'totalCents': json['totalCents'],
		'currency': json['currency'],
		'authorSharePct': json['authorSharePct'],
		'licence': json['licence'],
		'expiresAt': json['expiresAt'],
		'paidAt': json['paidAt'] ?? undefined,
		'refundableUntil': json['refundableUntil'] ?? undefined,
		'checkoutPath': json['checkoutPath'],
		'checkoutUrl': json['checkoutUrl'],
	};
}
export function GetToolboxPurchaseResponseDataToJSON(value?: GetToolboxPurchaseResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'asset': GetToolboxPurchaseResponseDataAssetToJSON(value.asset),
		'priceCents': value.priceCents,
		'taxCents': value.taxCents,
		'totalCents': value.totalCents,
		'currency': value.currency,
		'authorSharePct': value.authorSharePct,
		'licence': value.licence,
		'expiresAt': value.expiresAt,
		'paidAt': value.paidAt,
		'refundableUntil': value.refundableUntil,
		'checkoutPath': value.checkoutPath,
		'checkoutUrl': value.checkoutUrl,
	};
}
