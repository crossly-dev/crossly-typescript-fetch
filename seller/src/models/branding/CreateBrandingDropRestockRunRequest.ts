import { MinQtyPriceCents, MinQtyPriceCentsFromJSON, MinQtyPriceCentsToJSON } from '../common/MinQtyPriceCents.ts';
export interface CreateBrandingDropRestockRunRequest {
	tiers: Array<MinQtyPriceCents>;
	/** One of the drop's platform listings (uuid). Default: the drop's first listing. */
	platformListingId?: string | null;
	title?: string | null;
	description?: string | null;
	goalQty?: number | null;
	minQtyToProceed?: number;
	perBuyerMax?: number;
	days?: number;
	paymentMode?: CreateBrandingDropRestockRunRequestPaymentModeEnum;
	/** How long the drop's entrants have it to themselves. */
	priorityHours?: number;
	shareCopy?: string | null;
}
export enum CreateBrandingDropRestockRunRequestPaymentModeEnum {
	Authorize = 'authorize',
	PayRefund = 'pay_refund'
}
export function CreateBrandingDropRestockRunRequestFromJSON(json: any): CreateBrandingDropRestockRunRequest {
	return CreateBrandingDropRestockRunRequestFromJSONTyped(json, false);
}
export function CreateBrandingDropRestockRunRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropRestockRunRequest {
	if (json == null) return json;
	return {
		'tiers': ((json['tiers'] as Array<any>).map(MinQtyPriceCentsFromJSON)),
		'platformListingId': json['platformListingId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'goalQty': json['goalQty'] ?? undefined,
		'minQtyToProceed': json['minQtyToProceed'] ?? undefined,
		'perBuyerMax': json['perBuyerMax'] ?? undefined,
		'days': json['days'] ?? undefined,
		'paymentMode': json['paymentMode'] ?? undefined,
		'priorityHours': json['priorityHours'] ?? undefined,
		'shareCopy': json['shareCopy'] ?? undefined,
	};
}
export function CreateBrandingDropRestockRunRequestToJSON(value?: CreateBrandingDropRestockRunRequest | null): any {
	if (value == null) return value;
	return {
		'tiers': ((value.tiers as Array<any>).map(MinQtyPriceCentsToJSON)),
		'platformListingId': value.platformListingId,
		'title': value.title,
		'description': value.description,
		'goalQty': value.goalQty,
		'minQtyToProceed': value.minQtyToProceed,
		'perBuyerMax': value.perBuyerMax,
		'days': value.days,
		'paymentMode': value.paymentMode,
		'priorityHours': value.priorityHours,
		'shareCopy': value.shareCopy,
	};
}
