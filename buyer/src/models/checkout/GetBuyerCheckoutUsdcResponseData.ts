import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCheckoutUsdcResponseData {
  available: boolean;
  reason?: string | null;
  maxCents: number;
  networks: Array<string>;
}

export function GetBuyerCheckoutUsdcResponseDataFromJSON(json: any): GetBuyerCheckoutUsdcResponseData {
  return GetBuyerCheckoutUsdcResponseDataFromJSONTyped(json, false);
}

export function GetBuyerCheckoutUsdcResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCheckoutUsdcResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'maxCents': json['maxCents'],
    'networks': json['networks'],
  };
}

export function GetBuyerCheckoutUsdcResponseDataToJSON(value?: GetBuyerCheckoutUsdcResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
    'maxCents': value.maxCents,
    'networks': value.networks,
  };
}

