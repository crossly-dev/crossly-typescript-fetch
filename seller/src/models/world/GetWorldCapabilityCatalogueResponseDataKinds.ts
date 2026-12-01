import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCapabilityCatalogueResponseDataKindsClientsItem,
  GetWorldCapabilityCatalogueResponseDataKindsClientsItemFromJSON,
  GetWorldCapabilityCatalogueResponseDataKindsClientsItemFromJSONTyped,
  GetWorldCapabilityCatalogueResponseDataKindsClientsItemToJSON,
} from './GetWorldCapabilityCatalogueResponseDataKindsClientsItem.ts';

export interface GetWorldCapabilityCatalogueResponseDataKinds {
  /**
   * One line, for the collection page and "what does my NFT do".
   */
  summary: string;
  /**
   * Reserved: every kind is open to every declarer (user decision 10-06: creative
   * control everywhere). What a declaration may POINT AT is still checked --
   * a gate or portal only into a place you own, your own designs and uploads
   * (api services/world-kit/capability-refs.ts).
   */
  creatorOnly: boolean;
  /**
   * Needs a person's review before it is live (its asset, clip, quest or design).
   */
  review: GetWorldCapabilityCatalogueResponseDataKindsReviewEnum;
  /**
   * Who honours it.
   */
  clients: Array<GetWorldCapabilityCatalogueResponseDataKindsClientsItem>;
  kind: GetWorldCapabilityCatalogueResponseDataKindsKindEnum;
}

export enum GetWorldCapabilityCatalogueResponseDataKindsReviewEnum {
  Always = 'always',
  Never = 'never',
  Asset = 'asset'
}/**
*/
export enum GetWorldCapabilityCatalogueResponseDataKindsKindEnum {
  Portal = 'portal',
  Interactive = 'interactive',
  Place = 'place',
  Display = 'display',
  Badge = 'badge',
  Perk = 'perk',
  Wear = 'wear',
  Emote = 'emote',
  RoomTheme = 'room_theme',
  Pet = 'pet',
  Gate = 'gate',
  Quest = 'quest',
  GamePass = 'game_pass'
}

export function GetWorldCapabilityCatalogueResponseDataKindsFromJSON(json: any): GetWorldCapabilityCatalogueResponseDataKinds {
  return GetWorldCapabilityCatalogueResponseDataKindsFromJSONTyped(json, false);
}

export function GetWorldCapabilityCatalogueResponseDataKindsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityCatalogueResponseDataKinds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': json['summary'],
    'creatorOnly': json['creatorOnly'],
    'review': json['review'],
    'clients': ((json['clients'] as Array<any>).map(GetWorldCapabilityCatalogueResponseDataKindsClientsItemFromJSON)),
    'kind': json['kind'],
  };
}

export function GetWorldCapabilityCatalogueResponseDataKindsToJSON(value?: GetWorldCapabilityCatalogueResponseDataKinds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': value.summary,
    'creatorOnly': value.creatorOnly,
    'review': value.review,
    'clients': ((value.clients as Array<any>).map(GetWorldCapabilityCatalogueResponseDataKindsClientsItemToJSON)),
    'kind': value.kind,
  };
}

