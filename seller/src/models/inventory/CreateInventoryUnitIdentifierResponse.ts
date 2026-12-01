import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryUnitIdentifierResponse {
  unitId: string;
  created: boolean;
  normalised: string;
}

export function CreateInventoryUnitIdentifierResponseFromJSON(json: any): CreateInventoryUnitIdentifierResponse {
  return CreateInventoryUnitIdentifierResponseFromJSONTyped(json, false);
}

export function CreateInventoryUnitIdentifierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitIdentifierResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitId': json['unitId'],
    'created': json['created'],
    'normalised': json['normalised'],
  };
}

export function CreateInventoryUnitIdentifierResponseToJSON(value?: CreateInventoryUnitIdentifierResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitId': value.unitId,
    'created': value.created,
    'normalised': value.normalised,
  };
}

