import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketHallLoanResponseNext,
  CreateVaultMarketHallLoanResponseNextFromJSON,
  CreateVaultMarketHallLoanResponseNextFromJSONTyped,
  CreateVaultMarketHallLoanResponseNextToJSON,
} from './CreateVaultMarketHallLoanResponseNext.ts';

export interface CreateVaultMarketHallLoanResponse {
  status: string;
  resumed: boolean;
  next: CreateVaultMarketHallLoanResponseNext;
}

export function CreateVaultMarketHallLoanResponseFromJSON(json: any): CreateVaultMarketHallLoanResponse {
  return CreateVaultMarketHallLoanResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketHallLoanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketHallLoanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'resumed': json['resumed'],
    'next': CreateVaultMarketHallLoanResponseNextFromJSON(json['next']),
  };
}

export function CreateVaultMarketHallLoanResponseToJSON(value?: CreateVaultMarketHallLoanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'resumed': value.resumed,
    'next': CreateVaultMarketHallLoanResponseNextToJSON(value.next),
  };
}

