import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoreCreditResponseDataEntry,
  CreateStoreCreditResponseDataEntryFromJSON,
  CreateStoreCreditResponseDataEntryFromJSONTyped,
  CreateStoreCreditResponseDataEntryToJSON,
} from './CreateStoreCreditResponseDataEntry.ts';

export interface CreateStoreCreditResponseData {
  accountId: string;
  balanceCents: number;
  entry: CreateStoreCreditResponseDataEntry;
  /**
   * True when the idempotency key had already written: nothing moved this time.
   */
  existing: boolean;
}

export function CreateStoreCreditResponseDataFromJSON(json: any): CreateStoreCreditResponseData {
  return CreateStoreCreditResponseDataFromJSONTyped(json, false);
}

export function CreateStoreCreditResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreCreditResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': json['accountId'],
    'balanceCents': json['balanceCents'],
    'entry': CreateStoreCreditResponseDataEntryFromJSON(json['entry']),
    'existing': json['existing'],
  };
}

export function CreateStoreCreditResponseDataToJSON(value?: CreateStoreCreditResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountId': value.accountId,
    'balanceCents': value.balanceCents,
    'entry': CreateStoreCreditResponseDataEntryToJSON(value.entry),
    'existing': value.existing,
  };
}

