import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandingDropsItemConfigWherePlacementsItem,
  ListBrandingDropsItemConfigWherePlacementsItemFromJSON,
  ListBrandingDropsItemConfigWherePlacementsItemFromJSONTyped,
  ListBrandingDropsItemConfigWherePlacementsItemToJSON,
} from './ListBrandingDropsItemConfigWherePlacementsItem.ts';

export interface ListBrandingDropsItemConfigWhere {
  placements: Array<ListBrandingDropsItemConfigWherePlacementsItem>;
  liveStreamId?: string | null;
  embedIds?: Array<string> | null;
  wholesaleOnly?: boolean | null;
}

export function ListBrandingDropsItemConfigWhereFromJSON(json: any): ListBrandingDropsItemConfigWhere {
  return ListBrandingDropsItemConfigWhereFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigWhereFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhere {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'placements': ((json['placements'] as Array<any>).map(ListBrandingDropsItemConfigWherePlacementsItemFromJSON)),
    'liveStreamId': !exists(json, 'liveStreamId') ? undefined : json['liveStreamId'],
    'embedIds': !exists(json, 'embedIds') ? undefined : json['embedIds'],
    'wholesaleOnly': !exists(json, 'wholesaleOnly') ? undefined : json['wholesaleOnly'],
  };
}

export function ListBrandingDropsItemConfigWhereToJSON(value?: ListBrandingDropsItemConfigWhere | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'placements': ((value.placements as Array<any>).map(ListBrandingDropsItemConfigWherePlacementsItemToJSON)),
    'liveStreamId': value.liveStreamId,
    'embedIds': value.embedIds,
    'wholesaleOnly': value.wholesaleOnly,
  };
}

