import { exists, mapValues } from '../../runtime.ts';
export interface ListStreetDropsItem {
  id: string;
  title: string;
  status: ListStreetDropsItemStatusEnum;
  opensLineAt: string;
  releaseAt: string;
  units: number;
  entries: number;
  /**
   * Exactly one is set: the seller's plot, or their stall standing now.
   */
  plotIndex?: number | null;
  stallSpotIndex?: number | null;
  imageUrl?: string | null;
}

export enum ListStreetDropsItemStatusEnum {
  Cancelled = 'cancelled',
  Scheduled = 'scheduled',
  Closed = 'closed',
  LineOpen = 'line_open',
  Released = 'released'
}

export function ListStreetDropsItemFromJSON(json: any): ListStreetDropsItem {
  return ListStreetDropsItemFromJSONTyped(json, false);
}

export function ListStreetDropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetDropsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'status': json['status'],
    'opensLineAt': json['opensLineAt'],
    'releaseAt': json['releaseAt'],
    'units': json['units'],
    'entries': json['entries'],
    'plotIndex': !exists(json, 'plotIndex') ? undefined : json['plotIndex'],
    'stallSpotIndex': !exists(json, 'stallSpotIndex') ? undefined : json['stallSpotIndex'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function ListStreetDropsItemToJSON(value?: ListStreetDropsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'status': value.status,
    'opensLineAt': value.opensLineAt,
    'releaseAt': value.releaseAt,
    'units': value.units,
    'entries': value.entries,
    'plotIndex': value.plotIndex,
    'stallSpotIndex': value.stallSpotIndex,
    'imageUrl': value.imageUrl,
  };
}

