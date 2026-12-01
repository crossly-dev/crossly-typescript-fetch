import { exists, mapValues } from '../../runtime.ts';
/**
 * CONNECTED: headroom on the delegation over your own wallet. A ceiling on what we may pull, not a balance.
 */
export interface GetWeb3BalanceResponseDataConnected {
  headroomBaseUnits: string;
}

export function GetWeb3BalanceResponseDataConnectedFromJSON(json: any): GetWeb3BalanceResponseDataConnected {
  return GetWeb3BalanceResponseDataConnectedFromJSONTyped(json, false);
}

export function GetWeb3BalanceResponseDataConnectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BalanceResponseDataConnected {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'headroomBaseUnits': json['headroomBaseUnits'],
  };
}

export function GetWeb3BalanceResponseDataConnectedToJSON(value?: GetWeb3BalanceResponseDataConnected | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'headroomBaseUnits': value.headroomBaseUnits,
  };
}

