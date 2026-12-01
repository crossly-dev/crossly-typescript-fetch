export interface GetInventoryResponsePlatformListingsBundlePromo {
	itemsRequired: number;
	percentOff: number;
	mode: GetInventoryResponsePlatformListingsBundlePromoModeEnum;
	basePriceCents?: number | null;
	promoPriceCents?: number | null;
	workflowId?: string | null;
	workflowRunId?: string | null;
	appliedAt: string;
}
export enum GetInventoryResponsePlatformListingsBundlePromoModeEnum {
	Native = 'native',
	Synthetic = 'synthetic'
}
export function GetInventoryResponsePlatformListingsBundlePromoFromJSON(json: any): GetInventoryResponsePlatformListingsBundlePromo {
	return GetInventoryResponsePlatformListingsBundlePromoFromJSONTyped(json, false);
}
export function GetInventoryResponsePlatformListingsBundlePromoFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryResponsePlatformListingsBundlePromo {
	if (json == null) return json;
	return {
		'itemsRequired': json['itemsRequired'],
		'percentOff': json['percentOff'],
		'mode': json['mode'],
		'basePriceCents': json['basePriceCents'] ?? undefined,
		'promoPriceCents': json['promoPriceCents'] ?? undefined,
		'workflowId': json['workflowId'] ?? undefined,
		'workflowRunId': json['workflowRunId'] ?? undefined,
		'appliedAt': json['appliedAt'],
	};
}
export function GetInventoryResponsePlatformListingsBundlePromoToJSON(value?: GetInventoryResponsePlatformListingsBundlePromo | null): any {
	if (value == null) return value;
	return {
		'itemsRequired': value.itemsRequired,
		'percentOff': value.percentOff,
		'mode': value.mode,
		'basePriceCents': value.basePriceCents,
		'promoPriceCents': value.promoPriceCents,
		'workflowId': value.workflowId,
		'workflowRunId': value.workflowRunId,
		'appliedAt': value.appliedAt,
	};
}
