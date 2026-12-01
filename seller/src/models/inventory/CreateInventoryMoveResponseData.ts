import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryMoveResponseData {
  locationId?: string | null;
  moved: number;
  unitsMoved: number;
  /**
   * Ids that are not the seller's (or do not exist): skipped.
   */
  skipped: Array<string>;
}

export function CreateInventoryMoveResponseDataFromJSON(json: any): CreateInventoryMoveResponseData {
  return CreateInventoryMoveResponseDataFromJSONTyped(json, false);
}

export function CreateInventoryMoveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryMoveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'locationId': !exists(json, 'locationId') ? undefined : json['locationId'],
    'moved': json['moved'],
    'unitsMoved': json['unitsMoved'],
    'skipped': json['skipped'],
  };
}

export function CreateInventoryMoveResponseDataToJSON(value?: CreateInventoryMoveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'locationId': value.locationId,
    'moved': value.moved,
    'unitsMoved': value.unitsMoved,
    'skipped': value.skipped,
  };
}

