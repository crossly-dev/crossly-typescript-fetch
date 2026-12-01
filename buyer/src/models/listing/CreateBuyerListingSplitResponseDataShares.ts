import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerListingSplitResponseDataShares {
  token: string;
  shareCents: number;
  position: number;
}

export function CreateBuyerListingSplitResponseDataSharesFromJSON(json: any): CreateBuyerListingSplitResponseDataShares {
  return CreateBuyerListingSplitResponseDataSharesFromJSONTyped(json, false);
}

export function CreateBuyerListingSplitResponseDataSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingSplitResponseDataShares {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': json['token'],
    'shareCents': json['shareCents'],
    'position': json['position'],
  };
}

export function CreateBuyerListingSplitResponseDataSharesToJSON(value?: CreateBuyerListingSplitResponseDataShares | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': value.token,
    'shareCents': value.shareCents,
    'position': value.position,
  };
}

