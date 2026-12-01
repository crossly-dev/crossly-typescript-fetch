import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderResponseAppShare {
  appName: string;
  amount: number;
  /**
   * True when no ledger row exists yet: the expected cut, not the taken one.
   */
  estimated: boolean;
}

export function GetOrderResponseAppShareFromJSON(json: any): GetOrderResponseAppShare {
  return GetOrderResponseAppShareFromJSONTyped(json, false);
}

export function GetOrderResponseAppShareFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponseAppShare {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appName': json['appName'],
    'amount': json['amount'],
    'estimated': json['estimated'],
  };
}

export function GetOrderResponseAppShareToJSON(value?: GetOrderResponseAppShare | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appName': value.appName,
    'amount': value.amount,
    'estimated': value.estimated,
  };
}

