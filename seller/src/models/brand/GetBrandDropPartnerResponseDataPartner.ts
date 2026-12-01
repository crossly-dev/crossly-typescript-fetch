export interface GetBrandDropPartnerResponseDataPartner {
	id: string;
	sellerUserId: string;
	brandName: string;
	kind: string;
	status: string;
	/** NULL means "use the standard market fee" — NOT zero. See below. */
	feeBps?: number | null;
	promoFeeBps: number;
	feeWindowDays: number;
	feeUnitCap?: number | null;
	promoTier: string;
	maxDropsPerMonth: number;
	maxUnitsPerDrop?: number | null;
	canSelfPublish: boolean;
	canPreBid: boolean;
	canGateBuyerApi: boolean;
}
export function GetBrandDropPartnerResponseDataPartnerFromJSON(json: any): GetBrandDropPartnerResponseDataPartner {
	return GetBrandDropPartnerResponseDataPartnerFromJSONTyped(json, false);
}
export function GetBrandDropPartnerResponseDataPartnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandDropPartnerResponseDataPartner {
	if (json == null) return json;
	return {
		'id': json['id'],
		'sellerUserId': json['sellerUserId'],
		'brandName': json['brandName'],
		'kind': json['kind'],
		'status': json['status'],
		'feeBps': json['feeBps'] ?? undefined,
		'promoFeeBps': json['promoFeeBps'],
		'feeWindowDays': json['feeWindowDays'],
		'feeUnitCap': json['feeUnitCap'] ?? undefined,
		'promoTier': json['promoTier'],
		'maxDropsPerMonth': json['maxDropsPerMonth'],
		'maxUnitsPerDrop': json['maxUnitsPerDrop'] ?? undefined,
		'canSelfPublish': json['canSelfPublish'],
		'canPreBid': json['canPreBid'],
		'canGateBuyerApi': json['canGateBuyerApi'],
	};
}
export function GetBrandDropPartnerResponseDataPartnerToJSON(value?: GetBrandDropPartnerResponseDataPartner | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'sellerUserId': value.sellerUserId,
		'brandName': value.brandName,
		'kind': value.kind,
		'status': value.status,
		'feeBps': value.feeBps,
		'promoFeeBps': value.promoFeeBps,
		'feeWindowDays': value.feeWindowDays,
		'feeUnitCap': value.feeUnitCap,
		'promoTier': value.promoTier,
		'maxDropsPerMonth': value.maxDropsPerMonth,
		'maxUnitsPerDrop': value.maxUnitsPerDrop,
		'canSelfPublish': value.canSelfPublish,
		'canPreBid': value.canPreBid,
		'canGateBuyerApi': value.canGateBuyerApi,
	};
}
