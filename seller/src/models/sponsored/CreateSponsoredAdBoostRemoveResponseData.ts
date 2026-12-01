import { exists, mapValues } from '../../runtime.ts';
export interface CreateSponsoredAdBoostRemoveResponseData {
  cleared: number;
}

export function CreateSponsoredAdBoostRemoveResponseDataFromJSON(json: any): CreateSponsoredAdBoostRemoveResponseData {
  return CreateSponsoredAdBoostRemoveResponseDataFromJSONTyped(json, false);
}

export function CreateSponsoredAdBoostRemoveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBoostRemoveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cleared': json['cleared'],
  };
}

export function CreateSponsoredAdBoostRemoveResponseDataToJSON(value?: CreateSponsoredAdBoostRemoveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cleared': value.cleared,
  };
}

