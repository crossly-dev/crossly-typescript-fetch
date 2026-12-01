export interface GetBrandingBrandTermResponseDataCurrent {
	kind: string;
	feeBps?: number | null;
	maxDropsPerMonth: number;
	maxUnitsPerDrop?: number | null;
	canSelfPublish: boolean;
	canPreBid: boolean;
	promoTier: string;
}
export function GetBrandingBrandTermResponseDataCurrentFromJSON(json: any): GetBrandingBrandTermResponseDataCurrent {
	return GetBrandingBrandTermResponseDataCurrentFromJSONTyped(json, false);
}
export function GetBrandingBrandTermResponseDataCurrentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandTermResponseDataCurrent {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'feeBps': json['feeBps'] ?? undefined,
		'maxDropsPerMonth': json['maxDropsPerMonth'],
		'maxUnitsPerDrop': json['maxUnitsPerDrop'] ?? undefined,
		'canSelfPublish': json['canSelfPublish'],
		'canPreBid': json['canPreBid'],
		'promoTier': json['promoTier'],
	};
}
export function GetBrandingBrandTermResponseDataCurrentToJSON(value?: GetBrandingBrandTermResponseDataCurrent | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'feeBps': value.feeBps,
		'maxDropsPerMonth': value.maxDropsPerMonth,
		'maxUnitsPerDrop': value.maxUnitsPerDrop,
		'canSelfPublish': value.canSelfPublish,
		'canPreBid': value.canPreBid,
		'promoTier': value.promoTier,
	};
}
