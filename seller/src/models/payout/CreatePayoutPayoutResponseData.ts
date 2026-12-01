import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePayoutPayoutResponseDataPayout,
  CreatePayoutPayoutResponseDataPayoutFromJSON,
  CreatePayoutPayoutResponseDataPayoutFromJSONTyped,
  CreatePayoutPayoutResponseDataPayoutToJSON,
} from './CreatePayoutPayoutResponseDataPayout.ts';

export interface CreatePayoutPayoutResponseData {
  payout: CreatePayoutPayoutResponseDataPayout;
  feeCents: number;
}

export function CreatePayoutPayoutResponseDataFromJSON(json: any): CreatePayoutPayoutResponseData {
  return CreatePayoutPayoutResponseDataFromJSONTyped(json, false);
}

export function CreatePayoutPayoutResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutPayoutResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'payout': CreatePayoutPayoutResponseDataPayoutFromJSON(json['payout']),
    'feeCents': json['feeCents'],
  };
}

export function CreatePayoutPayoutResponseDataToJSON(value?: CreatePayoutPayoutResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'payout': CreatePayoutPayoutResponseDataPayoutToJSON(value.payout),
    'feeCents': value.feeCents,
  };
}

