import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketCreditResponse,
  GetVaultMarketCreditResponseFromJSON,
  GetVaultMarketCreditResponseFromJSONTyped,
  GetVaultMarketCreditResponseToJSON,
} from './GetVaultMarketCreditResponse.ts';

export interface CreateVaultMarketAdvanceRelistResponse {
  askId: string;
  matched: boolean;
  loan: GetVaultMarketCreditResponse;
}

export function CreateVaultMarketAdvanceRelistResponseFromJSON(json: any): CreateVaultMarketAdvanceRelistResponse {
  return CreateVaultMarketAdvanceRelistResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketAdvanceRelistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAdvanceRelistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'askId': json['askId'],
    'matched': json['matched'],
    'loan': GetVaultMarketCreditResponseFromJSON(json['loan']),
  };
}

export function CreateVaultMarketAdvanceRelistResponseToJSON(value?: CreateVaultMarketAdvanceRelistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'askId': value.askId,
    'matched': value.matched,
    'loan': GetVaultMarketCreditResponseToJSON(value.loan),
  };
}

