import { exists, mapValues } from '../../runtime.ts';
export interface CreateTradeBlockOfferRespondResponse {
  status: string;
  tradeId?: string | null;
  counterOfferId?: string | null;
  /**
   * Every item was already in the Crossly vault: the owners swapped on accept and the trade is complete.
   */
  settledInVault?: boolean | null;
}

export function CreateTradeBlockOfferRespondResponseFromJSON(json: any): CreateTradeBlockOfferRespondResponse {
  return CreateTradeBlockOfferRespondResponseFromJSONTyped(json, false);
}

export function CreateTradeBlockOfferRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockOfferRespondResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'tradeId': !exists(json, 'tradeId') ? undefined : json['tradeId'],
    'counterOfferId': !exists(json, 'counterOfferId') ? undefined : json['counterOfferId'],
    'settledInVault': !exists(json, 'settledInVault') ? undefined : json['settledInVault'],
  };
}

export function CreateTradeBlockOfferRespondResponseToJSON(value?: CreateTradeBlockOfferRespondResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'tradeId': value.tradeId,
    'counterOfferId': value.counterOfferId,
    'settledInVault': value.settledInVault,
  };
}

