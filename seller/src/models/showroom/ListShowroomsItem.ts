import { exists, mapValues } from '../../runtime.ts';
import {
  CreateShowroomPlacementResponseDataPlacements,
  CreateShowroomPlacementResponseDataPlacementsFromJSON,
  CreateShowroomPlacementResponseDataPlacementsFromJSONTyped,
  CreateShowroomPlacementResponseDataPlacementsToJSON,
} from './CreateShowroomPlacementResponseDataPlacements.ts';
import {
  ListShowroomsItemBilling,
  ListShowroomsItemBillingFromJSON,
  ListShowroomsItemBillingFromJSONTyped,
  ListShowroomsItemBillingToJSON,
} from './ListShowroomsItemBilling.ts';

export interface ListShowroomsItem {
  id: string;
  name: string;
  /**
   * 0 = the primary.
   */
  position: number;
  visibility: ListShowroomsItemVisibilityEnum;
  publicSlug?: string | null;
  autoIncludeInventory: boolean;
  /**
   * Pinned items (what is configured), not the automatic overflow.
   */
  pinnedCount: number;
  fixtureCount: number;
  billing: ListShowroomsItemBilling;
  placements: Array<CreateShowroomPlacementResponseDataPlacements>;
  createdAt: string;
}

export enum ListShowroomsItemVisibilityEnum {
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public'
}

export function ListShowroomsItemFromJSON(json: any): ListShowroomsItem {
  return ListShowroomsItemFromJSONTyped(json, false);
}

export function ListShowroomsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'position': json['position'],
    'visibility': json['visibility'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
    'autoIncludeInventory': json['autoIncludeInventory'],
    'pinnedCount': json['pinnedCount'],
    'fixtureCount': json['fixtureCount'],
    'billing': ListShowroomsItemBillingFromJSON(json['billing']),
    'placements': ((json['placements'] as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsFromJSON)),
    'createdAt': json['createdAt'],
  };
}

export function ListShowroomsItemToJSON(value?: ListShowroomsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'position': value.position,
    'visibility': value.visibility,
    'publicSlug': value.publicSlug,
    'autoIncludeInventory': value.autoIncludeInventory,
    'pinnedCount': value.pinnedCount,
    'fixtureCount': value.fixtureCount,
    'billing': ListShowroomsItemBillingToJSON(value.billing),
    'placements': ((value.placements as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsToJSON)),
    'createdAt': value.createdAt,
  };
}

