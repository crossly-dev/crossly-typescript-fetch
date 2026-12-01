import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCosmDesignsItemPopularity,
  ListWorldCosmDesignsItemPopularityFromJSON,
  ListWorldCosmDesignsItemPopularityFromJSONTyped,
  ListWorldCosmDesignsItemPopularityToJSON,
} from './ListWorldCosmDesignsItemPopularity.ts';

export interface ListWorldCosmDesignsItem {
  onChain: boolean;
  popularity?: ListWorldCosmDesignsItemPopularity | null;
  id: string;
  name: string;
  slot: string;
  tier: string;
  active: boolean;
  maxSupply?: number | null;
  mintedCount: number;
  chainAutoUnlock: boolean;
  previewImageUrl?: string | null;
}

export function ListWorldCosmDesignsItemFromJSON(json: any): ListWorldCosmDesignsItem {
  return ListWorldCosmDesignsItemFromJSONTyped(json, false);
}

export function ListWorldCosmDesignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCosmDesignsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'onChain': json['onChain'],
    'popularity': !exists(json, 'popularity') ? undefined : ListWorldCosmDesignsItemPopularityFromJSON(json['popularity']),
    'id': json['id'],
    'name': json['name'],
    'slot': json['slot'],
    'tier': json['tier'],
    'active': json['active'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'mintedCount': json['mintedCount'],
    'chainAutoUnlock': json['chainAutoUnlock'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
  };
}

export function ListWorldCosmDesignsItemToJSON(value?: ListWorldCosmDesignsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'onChain': value.onChain,
    'popularity': ListWorldCosmDesignsItemPopularityToJSON(value.popularity),
    'id': value.id,
    'name': value.name,
    'slot': value.slot,
    'tier': value.tier,
    'active': value.active,
    'maxSupply': value.maxSupply,
    'mintedCount': value.mintedCount,
    'chainAutoUnlock': value.chainAutoUnlock,
    'previewImageUrl': value.previewImageUrl,
  };
}

