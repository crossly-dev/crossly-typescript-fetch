import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketAuctionLotResponse {
  lotId: string;
  eventId: string;
  endsAt: string;
}

export function CreateVaultMarketAuctionLotResponseFromJSON(json: any): CreateVaultMarketAuctionLotResponse {
  return CreateVaultMarketAuctionLotResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketAuctionLotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAuctionLotResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lotId': json['lotId'],
    'eventId': json['eventId'],
    'endsAt': json['endsAt'],
  };
}

export function CreateVaultMarketAuctionLotResponseToJSON(value?: CreateVaultMarketAuctionLotResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lotId': value.lotId,
    'eventId': value.eventId,
    'endsAt': value.endsAt,
  };
}

