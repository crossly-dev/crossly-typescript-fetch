import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialEmoteResponseMoments,
  GetSpatialEmoteResponseMomentsFromJSON,
  GetSpatialEmoteResponseMomentsFromJSONTyped,
  GetSpatialEmoteResponseMomentsToJSON,
} from './GetSpatialEmoteResponseMoments.ts';
import {
  GetSpatialEmoteResponsePacks,
  GetSpatialEmoteResponsePacksFromJSON,
  GetSpatialEmoteResponsePacksFromJSONTyped,
  GetSpatialEmoteResponsePacksToJSON,
} from './GetSpatialEmoteResponsePacks.ts';
import {
  GetSpatialEmoteResponseView,
  GetSpatialEmoteResponseViewFromJSON,
  GetSpatialEmoteResponseViewFromJSONTyped,
  GetSpatialEmoteResponseViewToJSON,
} from './GetSpatialEmoteResponseView.ts';
import {
  GetSpatialEmoteResponseWheelItem,
  GetSpatialEmoteResponseWheelItemFromJSON,
  GetSpatialEmoteResponseWheelItemFromJSONTyped,
  GetSpatialEmoteResponseWheelItemToJSON,
} from './GetSpatialEmoteResponseWheelItem.ts';

export interface GetSpatialEmoteResponse {
  packs: Array<GetSpatialEmoteResponsePacks>;
  wheel: Array<GetSpatialEmoteResponseWheelItem>;
  /**
   * The wheel as it shows: labels, locks with their quest, ready dots.
   */
  view: Array<GetSpatialEmoteResponseView>;
  moments: Array<GetSpatialEmoteResponseMoments>;
  /**
   * Every unlock key: the packs, plus `emote:<id>` for each emote a held NFT unlocks (docs/NFT-CAPABILITIES.md).
   */
  unlocks: Array<string>;
}

export function GetSpatialEmoteResponseFromJSON(json: any): GetSpatialEmoteResponse {
  return GetSpatialEmoteResponseFromJSONTyped(json, false);
}

export function GetSpatialEmoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'packs': ((json['packs'] as Array<any>).map(GetSpatialEmoteResponsePacksFromJSON)),
    'wheel': ((json['wheel'] as Array<any>).map(GetSpatialEmoteResponseWheelItemFromJSON)),
    'view': ((json['view'] as Array<any>).map(GetSpatialEmoteResponseViewFromJSON)),
    'moments': ((json['moments'] as Array<any>).map(GetSpatialEmoteResponseMomentsFromJSON)),
    'unlocks': json['unlocks'],
  };
}

export function GetSpatialEmoteResponseToJSON(value?: GetSpatialEmoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'packs': ((value.packs as Array<any>).map(GetSpatialEmoteResponsePacksToJSON)),
    'wheel': ((value.wheel as Array<any>).map(GetSpatialEmoteResponseWheelItemToJSON)),
    'view': ((value.view as Array<any>).map(GetSpatialEmoteResponseViewToJSON)),
    'moments': ((value.moments as Array<any>).map(GetSpatialEmoteResponseMomentsToJSON)),
    'unlocks': value.unlocks,
  };
}

