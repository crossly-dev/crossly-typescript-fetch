import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePricingSettingRequest {
  matchOwnPrices?: boolean;
  acceptsLayaway?: boolean;
}

export function UpdatePricingSettingRequestFromJSON(json: any): UpdatePricingSettingRequest {
  return UpdatePricingSettingRequestFromJSONTyped(json, false);
}

export function UpdatePricingSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePricingSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matchOwnPrices': !exists(json, 'matchOwnPrices') ? undefined : json['matchOwnPrices'],
    'acceptsLayaway': !exists(json, 'acceptsLayaway') ? undefined : json['acceptsLayaway'],
  };
}

export function UpdatePricingSettingRequestToJSON(value?: UpdatePricingSettingRequest | null): any {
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

