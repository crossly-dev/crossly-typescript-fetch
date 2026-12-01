import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketHallLoanOptOutResponse {
  id: string;
  status: CreateVaultMarketHallLoanOptOutResponseStatusEnum;
  showingUntil?: string | null;
}

export enum CreateVaultMarketHallLoanOptOutResponseStatusEnum {
  Ended = 'ended',
  Ending = 'ending'
}

export function CreateVaultMarketHallLoanOptOutResponseFromJSON(json: any): CreateVaultMarketHallLoanOptOutResponse {
  return CreateVaultMarketHallLoanOptOutResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketHallLoanOptOutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketHallLoanOptOutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'showingUntil': !exists(json, 'showingUntil') ? undefined : json['showingUntil'],
  };
}

export function CreateVaultMarketHallLoanOptOutResponseToJSON(value?: CreateVaultMarketHallLoanOptOutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'showingUntil': value.showingUntil,
  };
}

