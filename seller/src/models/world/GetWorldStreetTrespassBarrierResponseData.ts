import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStreetTrespassBarrierResponseData {
  plotIndexes: Array<number>;
}

export function GetWorldStreetTrespassBarrierResponseDataFromJSON(json: any): GetWorldStreetTrespassBarrierResponseData {
  return GetWorldStreetTrespassBarrierResponseDataFromJSONTyped(json, false);
}

export function GetWorldStreetTrespassBarrierResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetTrespassBarrierResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plotIndexes': json['plotIndexes'],
  };
}

export function GetWorldStreetTrespassBarrierResponseDataToJSON(value?: GetWorldStreetTrespassBarrierResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plotIndexes': value.plotIndexes,
  };
}

