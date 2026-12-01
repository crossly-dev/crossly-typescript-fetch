import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPublicResponseDataSolvedDividers {
  containerKey: string;
  containerIndex: number;
  slotIndex: number;
  label: string;
}

export function GetSpatialPublicResponseDataSolvedDividersFromJSON(json: any): GetSpatialPublicResponseDataSolvedDividers {
  return GetSpatialPublicResponseDataSolvedDividersFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataSolvedDividersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataSolvedDividers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'containerKey': json['containerKey'],
    'containerIndex': json['containerIndex'],
    'slotIndex': json['slotIndex'],
    'label': json['label'],
  };
}

export function GetSpatialPublicResponseDataSolvedDividersToJSON(value?: GetSpatialPublicResponseDataSolvedDividers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'containerKey': value.containerKey,
    'containerIndex': value.containerIndex,
    'slotIndex': value.slotIndex,
    'label': value.label,
  };
}

