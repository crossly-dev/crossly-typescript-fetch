import { exists, mapValues } from '../../runtime.ts';
export interface GetPricingSettingResponseData {
  matchOwnPrices: boolean;
  acceptsLayaway: boolean;
}

export function GetPricingSettingResponseDataFromJSON(json: any): GetPricingSettingResponseData {
  return GetPricingSettingResponseDataFromJSONTyped(json, false);
}

export function GetPricingSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPricingSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matchOwnPrices': json['matchOwnPrices'],
    'acceptsLayaway': json['acceptsLayaway'],
  };
}

export function GetPricingSettingResponseDataToJSON(value?: GetPricingSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matchOwnPrices': value.matchOwnPrices,
    'acceptsLayaway': value.acceptsLayaway,
  };
}

