import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketExecutionQualityResponseBusiestKeys,
  GetVaultMarketExecutionQualityResponseBusiestKeysFromJSON,
  GetVaultMarketExecutionQualityResponseBusiestKeysFromJSONTyped,
  GetVaultMarketExecutionQualityResponseBusiestKeysToJSON,
} from './GetVaultMarketExecutionQualityResponseBusiestKeys.ts';
import {
  GetVaultMarketExecutionQualityResponseByOrderTypeAndSize,
  GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSON,
  GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSONTyped,
  GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeToJSON,
} from './GetVaultMarketExecutionQualityResponseByOrderTypeAndSize.ts';
import {
  GetVaultMarketExecutionQualityResponseTotal,
  GetVaultMarketExecutionQualityResponseTotalFromJSON,
  GetVaultMarketExecutionQualityResponseTotalFromJSONTyped,
  GetVaultMarketExecutionQualityResponseTotalToJSON,
} from './GetVaultMarketExecutionQualityResponseTotal.ts';

export interface GetVaultMarketExecutionQualityResponse {
  quarter: string;
  from: string;
  to: string;
  provisional: boolean;
  total: GetVaultMarketExecutionQualityResponseTotal;
  byOrderTypeAndSize: Array<GetVaultMarketExecutionQualityResponseByOrderTypeAndSize>;
  busiestKeys: Array<GetVaultMarketExecutionQualityResponseBusiestKeys>;
  method: Array<string>;
  orderHandlingVersion: string;
}

export function GetVaultMarketExecutionQualityResponseFromJSON(json: any): GetVaultMarketExecutionQualityResponse {
  return GetVaultMarketExecutionQualityResponseFromJSONTyped(json, false);
}

export function GetVaultMarketExecutionQualityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketExecutionQualityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quarter': json['quarter'],
    'from': json['from'],
    'to': json['to'],
    'provisional': json['provisional'],
    'total': GetVaultMarketExecutionQualityResponseTotalFromJSON(json['total']),
    'byOrderTypeAndSize': ((json['byOrderTypeAndSize'] as Array<any>).map(GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSON)),
    'busiestKeys': ((json['busiestKeys'] as Array<any>).map(GetVaultMarketExecutionQualityResponseBusiestKeysFromJSON)),
    'method': json['method'],
    'orderHandlingVersion': json['orderHandlingVersion'],
  };
}

export function GetVaultMarketExecutionQualityResponseToJSON(value?: GetVaultMarketExecutionQualityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quarter': value.quarter,
    'from': value.from,
    'to': value.to,
    'provisional': value.provisional,
    'total': GetVaultMarketExecutionQualityResponseTotalToJSON(value.total),
    'byOrderTypeAndSize': ((value.byOrderTypeAndSize as Array<any>).map(GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeToJSON)),
    'busiestKeys': ((value.busiestKeys as Array<any>).map(GetVaultMarketExecutionQualityResponseBusiestKeysToJSON)),
    'method': value.method,
    'orderHandlingVersion': value.orderHandlingVersion,
  };
}

