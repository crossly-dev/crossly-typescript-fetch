import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAuctionRetractResponseData {
  retracted: number;
}

export function CreateBuyerAuctionRetractResponseDataFromJSON(json: any): CreateBuyerAuctionRetractResponseData {
  return CreateBuyerAuctionRetractResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerAuctionRetractResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionRetractResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'retracted': json['retracted'],
  };
}

export function CreateBuyerAuctionRetractResponseDataToJSON(value?: CreateBuyerAuctionRetractResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'retracted': value.retracted,
  };
}

