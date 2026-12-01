import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionComboRfqResponseAnswers {
  id: string;
  priceCents: number;
  status: GetVaultMarketOptionComboRfqResponseAnswersStatusEnum;
  firmUntil: string;
  yours: boolean;
}

export enum GetVaultMarketOptionComboRfqResponseAnswersStatusEnum {
  Expired = 'expired',
  Live = 'live',
  Accepted = 'accepted',
  Withdrawn = 'withdrawn'
}

export function GetVaultMarketOptionComboRfqResponseAnswersFromJSON(json: any): GetVaultMarketOptionComboRfqResponseAnswers {
  return GetVaultMarketOptionComboRfqResponseAnswersFromJSONTyped(json, false);
}

export function GetVaultMarketOptionComboRfqResponseAnswersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionComboRfqResponseAnswers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'priceCents': json['priceCents'],
    'status': json['status'],
    'firmUntil': json['firmUntil'],
    'yours': json['yours'],
  };
}

export function GetVaultMarketOptionComboRfqResponseAnswersToJSON(value?: GetVaultMarketOptionComboRfqResponseAnswers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'priceCents': value.priceCents,
    'status': value.status,
    'firmUntil': value.firmUntil,
    'yours': value.yours,
  };
}

