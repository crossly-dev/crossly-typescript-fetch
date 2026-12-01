import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWholesaleReserveRequest {
  units: number;
}

export function UpdateWholesaleReserveRequestFromJSON(json: any): UpdateWholesaleReserveRequest {
  return UpdateWholesaleReserveRequestFromJSONTyped(json, false);
}

export function UpdateWholesaleReserveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleReserveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
  };
}

export function UpdateWholesaleReserveRequestToJSON(value?: UpdateWholesaleReserveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': value.units,
  };
}

