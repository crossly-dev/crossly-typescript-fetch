import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionRollRequest {
  fromContractId: string;
  toContractId: string;
  limitNetCents: number;
  quantity?: number | null;
  tif?: CreateVaultMarketOptionRollRequestTifEnum;
  expiresAt?: string | null;
  subaccountId?: string | null;
  practice?: boolean;
}

export enum CreateVaultMarketOptionRollRequestTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}

export function CreateVaultMarketOptionRollRequestFromJSON(json: any): CreateVaultMarketOptionRollRequest {
  return CreateVaultMarketOptionRollRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionRollRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionRollRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fromContractId': json['fromContractId'],
    'toContractId': json['toContractId'],
    'limitNetCents': json['limitNetCents'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'tif': !exists(json, 'tif') ? undefined : json['tif'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
    'practice': !exists(json, 'practice') ? undefined : json['practice'],
  };
}

export function CreateVaultMarketOptionRollRequestToJSON(value?: CreateVaultMarketOptionRollRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fromContractId': value.fromContractId,
    'toContractId': value.toContractId,
    'limitNetCents': value.limitNetCents,
    'quantity': value.quantity,
    'tif': value.tif,
    'expiresAt': value.expiresAt,
    'subaccountId': value.subaccountId,
    'practice': value.practice,
  };
}

