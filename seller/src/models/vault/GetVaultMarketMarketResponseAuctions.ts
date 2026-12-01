import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarketResponseAuctions {
  id: string;
  kind: GetVaultMarketMarketResponseAuctionsKindEnum;
  endsAt: Date;
}

export enum GetVaultMarketMarketResponseAuctionsKindEnum {
  BuyIn = 'buy_in',
  SellOff = 'sell_off'
}

export function GetVaultMarketMarketResponseAuctionsFromJSON(json: any): GetVaultMarketMarketResponseAuctions {
  return GetVaultMarketMarketResponseAuctionsFromJSONTyped(json, false);
}

export function GetVaultMarketMarketResponseAuctionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseAuctions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'endsAt': (new Date(json['endsAt'])),
  };
}

export function GetVaultMarketMarketResponseAuctionsToJSON(value?: GetVaultMarketMarketResponseAuctions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'endsAt': (value.endsAt.toISOString()),
  };
}

