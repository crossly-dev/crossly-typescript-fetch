export interface CreateBrandingDropPublishResponseDataConfigWorld {
	purchaseFlow: CreateBrandingDropPublishResponseDataConfigWorldPurchaseFlowEnum;
	countdownObject: boolean;
	worldId?: string | null;
	placeSlug?: string | null;
	boothSpotIndex?: number | null;
	displayModelId?: string | null;
	avatarGate?: { [key: string]: any; } | null;
	eventTieId?: string | null;
	rewardItemIds?: Array<string> | null;
}
export enum CreateBrandingDropPublishResponseDataConfigWorldPurchaseFlowEnum {
	Handoff = 'handoff',
	InWorldCbx = 'in_world_cbx'
}
export function CreateBrandingDropPublishResponseDataConfigWorldFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigWorld {
	return CreateBrandingDropPublishResponseDataConfigWorldFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseDataConfigWorldFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigWorld {
	if (json == null) return json;
	return {
		'purchaseFlow': json['purchaseFlow'],
		'countdownObject': json['countdownObject'],
		'worldId': json['worldId'] ?? undefined,
		'placeSlug': json['placeSlug'] ?? undefined,
		'boothSpotIndex': json['boothSpotIndex'] ?? undefined,
		'displayModelId': json['displayModelId'] ?? undefined,
		'avatarGate': json['avatarGate'] ?? undefined,
		'eventTieId': json['eventTieId'] ?? undefined,
		'rewardItemIds': json['rewardItemIds'] ?? undefined,
	};
}
export function CreateBrandingDropPublishResponseDataConfigWorldToJSON(value?: CreateBrandingDropPublishResponseDataConfigWorld | null): any {
	if (value == null) return value;
	return {
		'purchaseFlow': value.purchaseFlow,
		'countdownObject': value.countdownObject,
		'worldId': value.worldId,
		'placeSlug': value.placeSlug,
		'boothSpotIndex': value.boothSpotIndex,
		'displayModelId': value.displayModelId,
		'avatarGate': value.avatarGate,
		'eventTieId': value.eventTieId,
		'rewardItemIds': value.rewardItemIds,
	};
}
