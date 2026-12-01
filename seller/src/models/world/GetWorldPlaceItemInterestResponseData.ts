import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPlaceItemInterestResponseData {
  viewersToday: number;
}

export function GetWorldPlaceItemInterestResponseDataFromJSON(json: any): GetWorldPlaceItemInterestResponseData {
  return GetWorldPlaceItemInterestResponseDataFromJSONTyped(json, false);
}

export function GetWorldPlaceItemInterestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceItemInterestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'viewersToday': json['viewersToday'],
  };
}

export function GetWorldPlaceItemInterestResponseDataToJSON(value?: GetWorldPlaceItemInterestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'viewersToday': value.viewersToday,
  };
}

