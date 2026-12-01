import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandingDropsItemConfigWorldAvatarGate,
  ListBrandingDropsItemConfigWorldAvatarGateFromJSON,
  ListBrandingDropsItemConfigWorldAvatarGateFromJSONTyped,
  ListBrandingDropsItemConfigWorldAvatarGateToJSON,
} from './ListBrandingDropsItemConfigWorldAvatarGate.ts';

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
    'avatarGate': !exists(json, 'avatarGate') ? undefined : ListBrandingDropsItemConfigWorldAvatarGateFromJSON(json['avatarGate']),
    'eventTieId': !exists(json, 'eventTieId') ? undefined : json['eventTieId'],
    'rewardItemIds': !exists(json, 'rewardItemIds') ? undefined : json['rewardItemIds'],
  };
}

export function ListBrandingDropsItemConfigWorldToJSON(value?: ListBrandingDropsItemConfigWorld | null): any {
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
    'avatarGate': ListBrandingDropsItemConfigWorldAvatarGateToJSON(value.avatarGate),
    'eventTieId': value.eventTieId,
    'rewardItemIds': value.rewardItemIds,
  };
}

