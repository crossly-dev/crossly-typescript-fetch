import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoreCreditResponseDataEntry,
  CreateStoreCreditResponseDataEntryFromJSON,
  CreateStoreCreditResponseDataEntryFromJSONTyped,
  CreateStoreCreditResponseDataEntryToJSON,
} from './CreateStoreCreditResponseDataEntry.ts';
import {
  ListStoreCreditItem,
  ListStoreCreditItemFromJSON,
  ListStoreCreditItemFromJSONTyped,
  ListStoreCreditItemToJSON,
} from './ListStoreCreditItem.ts';

export interface GetStoreCreditAccountResponseData {
  account: ListStoreCreditItem;
  entries: Array<CreateStoreCreditResponseDataEntry>;
}

export function GetStoreCreditAccountResponseDataFromJSON(json: any): GetStoreCreditAccountResponseData {
  return GetStoreCreditAccountResponseDataFromJSONTyped(json, false);
}

export function GetStoreCreditAccountResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditAccountResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'account': ListStoreCreditItemFromJSON(json['account']),
    'entries': ((json['entries'] as Array<any>).map(CreateStoreCreditResponseDataEntryFromJSON)),
  };
}

export function GetStoreCreditAccountResponseDataToJSON(value?: GetStoreCreditAccountResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'account': ListStoreCreditItemToJSON(value.account),
    'entries': ((value.entries as Array<any>).map(CreateStoreCreditResponseDataEntryToJSON)),
  };
}

