import { exists, mapValues } from '../../runtime.ts';
export interface GetTradeBlockTradeResponse {
  trades: Array<any>;
}

export function GetTradeBlockTradeResponseFromJSON(json: any): GetTradeBlockTradeResponse {
  return GetTradeBlockTradeResponseFromJSONTyped(json, false);
}

export function GetTradeBlockTradeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTradeBlockTradeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trades': json['trades'],
  };
}

export function GetTradeBlockTradeResponseToJSON(value?: GetTradeBlockTradeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trades': value.trades,
  };
}

