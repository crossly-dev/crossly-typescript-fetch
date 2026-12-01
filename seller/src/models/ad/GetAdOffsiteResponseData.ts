import { exists, mapValues } from '../../runtime.ts';
import {
  GetAdOffsiteResponseDataTerms,
  GetAdOffsiteResponseDataTermsFromJSON,
  GetAdOffsiteResponseDataTermsFromJSONTyped,
  GetAdOffsiteResponseDataTermsToJSON,
} from './GetAdOffsiteResponseDataTerms.ts';

export interface GetAdOffsiteResponseData {
  enabled: boolean;
  maxOffsiteShareBps?: number | null;
  minReturnBps?: number | null;
  returnWindowDays?: number | null;
  allowedNetworks?: Array<string> | null;
  autoPausedAt?: string | null;
  autoPausedReason?: string | null;
  optedInAt?: string | null;
  terms: GetAdOffsiteResponseDataTerms;
  networkWired: boolean;
}

export function GetAdOffsiteResponseDataFromJSON(json: any): GetAdOffsiteResponseData {
  return GetAdOffsiteResponseDataFromJSONTyped(json, false);
}

export function GetAdOffsiteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'maxOffsiteShareBps': !exists(json, 'maxOffsiteShareBps') ? undefined : json['maxOffsiteShareBps'],
    'minReturnBps': !exists(json, 'minReturnBps') ? undefined : json['minReturnBps'],
    'returnWindowDays': !exists(json, 'returnWindowDays') ? undefined : json['returnWindowDays'],
    'allowedNetworks': !exists(json, 'allowedNetworks') ? undefined : json['allowedNetworks'],
    'autoPausedAt': !exists(json, 'autoPausedAt') ? undefined : json['autoPausedAt'],
    'autoPausedReason': !exists(json, 'autoPausedReason') ? undefined : json['autoPausedReason'],
    'optedInAt': !exists(json, 'optedInAt') ? undefined : json['optedInAt'],
    'terms': GetAdOffsiteResponseDataTermsFromJSON(json['terms']),
    'networkWired': json['networkWired'],
  };
}

export function GetAdOffsiteResponseDataToJSON(value?: GetAdOffsiteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'maxOffsiteShareBps': value.maxOffsiteShareBps,
    'minReturnBps': value.minReturnBps,
    'returnWindowDays': value.returnWindowDays,
    'allowedNetworks': value.allowedNetworks,
    'autoPausedAt': value.autoPausedAt,
    'autoPausedReason': value.autoPausedReason,
    'optedInAt': value.optedInAt,
    'terms': GetAdOffsiteResponseDataTermsToJSON(value.terms),
    'networkWired': value.networkWired,
  };
}

