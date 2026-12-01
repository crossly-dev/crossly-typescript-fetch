import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purchaseFlow': json['purchaseFlow'],
    'countdownObject': json['countdownObject'],
    'worldId': !exists(json, 'worldId') ? undefined : json['worldId'],
    'placeSlug': !exists(json, 'placeSlug') ? undefined : json['placeSlug'],
    'boothSpotIndex': !exists(json, 'boothSpotIndex') ? undefined : json['boothSpotIndex'],
    'displayModelId': !exists(json, 'displayModelId') ? undefined : json['displayModelId'],
    'avatarGate': !exists(json, 'avatarGate') ? undefined : json['avatarGate'],
    'eventTieId': !exists(json, 'eventTieId') ? undefined : json['eventTieId'],
    'rewardItemIds': !exists(json, 'rewardItemIds') ? undefined : json['rewardItemIds'],
  };
}

export function CreateBrandingDropPublishResponseDataConfigWorldToJSON(value?: CreateBrandingDropPublishResponseDataConfigWorld | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

