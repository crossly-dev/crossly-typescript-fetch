import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketAuctionLotBidResponse {
  leading: boolean;
  priceCents: number;
  reserveMet: boolean;
  endsAt: string;
  minNextBidCents: number;
}

export function CreateVaultMarketAuctionLotBidResponseFromJSON(json: any): CreateVaultMarketAuctionLotBidResponse {
  return CreateVaultMarketAuctionLotBidResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketAuctionLotBidResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAuctionLotBidResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'leading': json['leading'],
    'priceCents': json['priceCents'],
    'reserveMet': json['reserveMet'],
    'endsAt': json['endsAt'],
    'minNextBidCents': json['minNextBidCents'],
  };
}

export function CreateVaultMarketAuctionLotBidResponseToJSON(value?: CreateVaultMarketAuctionLotBidResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'leading': value.leading,
    'priceCents': value.priceCents,
    'reserveMet': value.reserveMet,
    'endsAt': value.endsAt,
    'minNextBidCents': value.minNextBidCents,
  };
}

