import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketIndexBuyResponseResultsOrder,
  CreateVaultMarketIndexBuyResponseResultsOrderFromJSON,
  CreateVaultMarketIndexBuyResponseResultsOrderFromJSONTyped,
  CreateVaultMarketIndexBuyResponseResultsOrderToJSON,
} from './CreateVaultMarketIndexBuyResponseResultsOrder.ts';

export interface CreateVaultMarketIndexBuyResponseResults {
  bookKey: string;
  ok: boolean;
  markCents?: number | null;
  limitCents?: number | null;
  units: number;
  error?: string | null;
  code?: string | null;
  order?: CreateVaultMarketIndexBuyResponseResultsOrder | null;
}

export function CreateVaultMarketIndexBuyResponseResultsFromJSON(json: any): CreateVaultMarketIndexBuyResponseResults {
  return CreateVaultMarketIndexBuyResponseResultsFromJSONTyped(json, false);
}

export function CreateVaultMarketIndexBuyResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketIndexBuyResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'ok': json['ok'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'units': json['units'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'order': !exists(json, 'order') ? undefined : CreateVaultMarketIndexBuyResponseResultsOrderFromJSON(json['order']),
  };
}

export function CreateVaultMarketIndexBuyResponseResultsToJSON(value?: CreateVaultMarketIndexBuyResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'ok': value.ok,
    'markCents': value.markCents,
    'limitCents': value.limitCents,
    'units': value.units,
    'error': value.error,
    'code': value.code,
    'order': CreateVaultMarketIndexBuyResponseResultsOrderToJSON(value.order),
  };
}

