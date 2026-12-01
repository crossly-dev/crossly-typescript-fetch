export interface UpdateCosmPegRequest {
	platformListingId: string;
	sellerUserId: string;
	enabled: boolean;
	targetCents: number;
	floorBaseUnits?: string;
	ceilingBaseUnits?: string;
	maxChangeBps?: number;
	minChangeBps?: number;
}
export function UpdateCosmPegRequestFromJSON(json: any): UpdateCosmPegRequest {
	return UpdateCosmPegRequestFromJSONTyped(json, false);
}
export function UpdateCosmPegRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmPegRequest {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'sellerUserId': json['sellerUserId'],
		'enabled': json['enabled'],
		'targetCents': json['targetCents'],
		'floorBaseUnits': json['floorBaseUnits'] ?? undefined,
		'ceilingBaseUnits': json['ceilingBaseUnits'] ?? undefined,
		'maxChangeBps': json['maxChangeBps'] ?? undefined,
		'minChangeBps': json['minChangeBps'] ?? undefined,
	};
}
export function UpdateCosmPegRequestToJSON(value?: UpdateCosmPegRequest | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'sellerUserId': value.sellerUserId,
		'enabled': value.enabled,
		'targetCents': value.targetCents,
		'floorBaseUnits': value.floorBaseUnits,
		'ceilingBaseUnits': value.ceilingBaseUnits,
		'maxChangeBps': value.maxChangeBps,
		'minChangeBps': value.minChangeBps,
	};
}
