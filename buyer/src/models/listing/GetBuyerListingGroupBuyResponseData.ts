import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingGroupBuyResponseData {
  id: string;
  status: string;
  endsAt: string;
  basePriceCents: number;
  joined: number;
  currentPriceCents: number;
}

export function GetBuyerListingGroupBuyResponseDataFromJSON(json: any): GetBuyerListingGroupBuyResponseData {
  return GetBuyerListingGroupBuyResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingGroupBuyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingGroupBuyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'endsAt': json['endsAt'],
    'basePriceCents': json['basePriceCents'],
    'joined': json['joined'],
    'currentPriceCents': json['currentPriceCents'],
  };
}

export function GetBuyerListingGroupBuyResponseDataToJSON(value?: GetBuyerListingGroupBuyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'endsAt': value.endsAt,
    'basePriceCents': value.basePriceCents,
    'joined': value.joined,
    'currentPriceCents': value.currentPriceCents,
  };
}

