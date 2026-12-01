import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAuctionLotResponseEvent {
  id: string;
  kind: GetVaultMarketAuctionLotResponseEventKindEnum;
  title: string;
  startsAt: string;
  endsAt: string;
}

export enum GetVaultMarketAuctionLotResponseEventKindEnum {
  Weekly = 'weekly',
  Premier = 'premier'
}

export function GetVaultMarketAuctionLotResponseEventFromJSON(json: any): GetVaultMarketAuctionLotResponseEvent {
  return GetVaultMarketAuctionLotResponseEventFromJSONTyped(json, false);
}

export function GetVaultMarketAuctionLotResponseEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionLotResponseEvent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
  };
}

export function GetVaultMarketAuctionLotResponseEventToJSON(value?: GetVaultMarketAuctionLotResponseEvent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'title': value.title,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
  };
}

