import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAuctionLotResponseMe {
  isOwner: boolean;
  leading: boolean;
  maxCents?: number | null;
  won: boolean;
}

export function GetVaultMarketAuctionLotResponseMeFromJSON(json: any): GetVaultMarketAuctionLotResponseMe {
  return GetVaultMarketAuctionLotResponseMeFromJSONTyped(json, false);
}

export function GetVaultMarketAuctionLotResponseMeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionLotResponseMe {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'isOwner': json['isOwner'],
    'leading': json['leading'],
    'maxCents': !exists(json, 'maxCents') ? undefined : json['maxCents'],
    'won': json['won'],
  };
}

export function GetVaultMarketAuctionLotResponseMeToJSON(value?: GetVaultMarketAuctionLotResponseMe | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'isOwner': value.isOwner,
    'leading': value.leading,
    'maxCents': value.maxCents,
    'won': value.won,
  };
}

