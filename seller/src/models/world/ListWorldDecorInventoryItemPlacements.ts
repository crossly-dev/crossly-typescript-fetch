import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldDecorRetractResponseDataInventorySpaces,
  CreateWorldDecorRetractResponseDataInventorySpacesFromJSON,
  CreateWorldDecorRetractResponseDataInventorySpacesFromJSONTyped,
  CreateWorldDecorRetractResponseDataInventorySpacesToJSON,
} from './CreateWorldDecorRetractResponseDataInventorySpaces.ts';

export interface ListWorldDecorInventoryItemPlacements {
  space: CreateWorldDecorRetractResponseDataInventorySpaces;
  /**
   * Copies in use there: placements of a prop, 1 for a finish.
   */
  count: number;
}

export function ListWorldDecorInventoryItemPlacementsFromJSON(json: any): ListWorldDecorInventoryItemPlacements {
  return ListWorldDecorInventoryItemPlacementsFromJSONTyped(json, false);
}

export function ListWorldDecorInventoryItemPlacementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorInventoryItemPlacements {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'space': CreateWorldDecorRetractResponseDataInventorySpacesFromJSON(json['space']),
    'count': json['count'],
  };
}

export function ListWorldDecorInventoryItemPlacementsToJSON(value?: ListWorldDecorInventoryItemPlacements | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'space': CreateWorldDecorRetractResponseDataInventorySpacesToJSON(value.space),
    'count': value.count,
  };
}

