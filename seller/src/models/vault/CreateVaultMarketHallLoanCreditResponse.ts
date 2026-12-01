import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketHallLoanCreditResponse {
  id: string;
  credit: CreateVaultMarketHallLoanCreditResponseCreditEnum;
}

export enum CreateVaultMarketHallLoanCreditResponseCreditEnum {
  nameOption = 'name',
  anonymous = 'anonymous'
}

export function CreateVaultMarketHallLoanCreditResponseFromJSON(json: any): CreateVaultMarketHallLoanCreditResponse {
  return CreateVaultMarketHallLoanCreditResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketHallLoanCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketHallLoanCreditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'credit': json['credit'],
  };
}

export function CreateVaultMarketHallLoanCreditResponseToJSON(value?: CreateVaultMarketHallLoanCreditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'credit': value.credit,
  };
}

