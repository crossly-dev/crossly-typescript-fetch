import { exists } from '../../runtime.ts';
import { ListBrandingDropsItemConfigWorldAvatarGate, ListBrandingDropsItemConfigWorldAvatarGateFromJSON, ListBrandingDropsItemConfigWorldAvatarGateToJSON } from './ListBrandingDropsItemConfigWorldAvatarGate.ts';
export interface ListBrandingDropsItemConfigWorld {
	purchaseFlow: ListBrandingDropsItemConfigWorldPurchaseFlowEnum;
	countdownObject: boolean;
	worldId?: string | null;
	placeSlug?: string | null;
	boothSpotIndex?: number | null;
	displayModelId?: string | null;
	avatarGate?: ListBrandingDropsItemConfigWorldAvatarGate | null;
	eventTieId?: string | null;
	rewardItemIds?: Array<string> | null;
}
export enum ListBrandingDropsItemConfigWorldPurchaseFlowEnum {
	Handoff = 'handoff',
	InWorldCbx = 'in_world_cbx'
}
export function ListBrandingDropsItemConfigWorldFromJSON(json: any): ListBrandingDropsItemConfigWorld {
	return ListBrandingDropsItemConfigWorldFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigWorldFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWorld {
	if (json == null) return json;
	return {
		'purchaseFlow': json['purchaseFlow'],
		'countdownObject': json['countdownObject'],
		'worldId': json['worldId'] ?? undefined,
		'placeSlug': json['placeSlug'] ?? undefined,
		'boothSpotIndex': json['boothSpotIndex'] ?? undefined,
		'displayModelId': json['displayModelId'] ?? undefined,
		'avatarGate': !exists(json, 'avatarGate') ? undefined : ListBrandingDropsItemConfigWorldAvatarGateFromJSON(json['avatarGate']),
		'eventTieId': json['eventTieId'] ?? undefined,
		'rewardItemIds': json['rewardItemIds'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigWorldToJSON(value?: ListBrandingDropsItemConfigWorld | null): any {
	if (value == null) return value;
	return {
		'purchaseFlow': value.purchaseFlow,
		'countdownObject': value.countdownObject,
		'worldId': value.worldId,
		'placeSlug': value.placeSlug,
		'boothSpotIndex': value.boothSpotIndex,
		'displayModelId': value.displayModelId,
		'avatarGate': ListBrandingDropsItemConfigWorldAvatarGateToJSON(value.avatarGate),
		'eventTieId': value.eventTieId,
		'rewardItemIds': value.rewardItemIds,
	};
}
