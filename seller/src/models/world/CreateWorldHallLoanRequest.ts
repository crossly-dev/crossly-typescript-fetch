import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldHallLoanRequest {
  vaultItemId: string;
  credit?: CreateWorldHallLoanRequestCreditEnum;
}

export enum CreateWorldHallLoanRequestCreditEnum {
  nameOption = 'name',
  anonymous = 'anonymous'
}

export function CreateWorldHallLoanRequestFromJSON(json: any): CreateWorldHallLoanRequest {
  return CreateWorldHallLoanRequestFromJSONTyped(json, false);
}

export function CreateWorldHallLoanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHallLoanRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'credit': !exists(json, 'credit') ? undefined : json['credit'],
  };
}

export function CreateWorldHallLoanRequestToJSON(value?: CreateWorldHallLoanRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'credit': value.credit,
  };
}

