import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderEvidenceResponseDataUnits {
  unitId: string;
  identifiers: Array<{ [key: string]: any; }>;
}

export function GetOrderEvidenceResponseDataUnitsFromJSON(json: any): GetOrderEvidenceResponseDataUnits {
  return GetOrderEvidenceResponseDataUnitsFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitId': json['unitId'],
    'identifiers': json['identifiers'],
  };
}

export function GetOrderEvidenceResponseDataUnitsToJSON(value?: GetOrderEvidenceResponseDataUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitId': value.unitId,
    'identifiers': value.identifiers,
  };
}

