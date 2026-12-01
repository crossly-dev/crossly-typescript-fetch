import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldHallLoanResponseDataLoans {
  id: string;
  vaultItemId: string;
  skuId: string;
  name?: string | null;
  credit: string;
  since: string;
}

export function GetWorldHallLoanResponseDataLoansFromJSON(json: any): GetWorldHallLoanResponseDataLoans {
  return GetWorldHallLoanResponseDataLoansFromJSONTyped(json, false);
}

export function GetWorldHallLoanResponseDataLoansFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallLoanResponseDataLoans {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'vaultItemId': json['vaultItemId'],
    'skuId': json['skuId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'credit': json['credit'],
    'since': json['since'],
  };
}

export function GetWorldHallLoanResponseDataLoansToJSON(value?: GetWorldHallLoanResponseDataLoans | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'vaultItemId': value.vaultItemId,
    'skuId': value.skuId,
    'name': value.name,
    'credit': value.credit,
    'since': value.since,
  };
}

