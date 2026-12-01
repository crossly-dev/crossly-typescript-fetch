import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryMoveRequest {
  /**
   * The location to move them to; null clears their location.
   */
  locationId: string | null;
  /**
   * Inventory item ids to move (their location and storage bin).
   */
  ids?: Array<string>;
  /**
   * Identified unit ids to place, for copies of one item kept in different bins.
   */
  unitIds?: Array<string>;
}

export function CreateInventoryMoveRequestFromJSON(json: any): CreateInventoryMoveRequest {
  return CreateInventoryMoveRequestFromJSONTyped(json, false);
}

export function CreateInventoryMoveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryMoveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'locationId': json['locationId'],
    'ids': !exists(json, 'ids') ? undefined : json['ids'],
    'unitIds': !exists(json, 'unitIds') ? undefined : json['unitIds'],
  };
}

export function CreateInventoryMoveRequestToJSON(value?: CreateInventoryMoveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'locationId': value.locationId,
    'ids': value.ids,
    'unitIds': value.unitIds,
  };
}

