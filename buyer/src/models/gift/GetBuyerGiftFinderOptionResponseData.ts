import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerGiftFinderOptionResponseDataBudgets,
  GetBuyerGiftFinderOptionResponseDataBudgetsFromJSON,
  GetBuyerGiftFinderOptionResponseDataBudgetsFromJSONTyped,
  GetBuyerGiftFinderOptionResponseDataBudgetsToJSON,
} from './GetBuyerGiftFinderOptionResponseDataBudgets.ts';
import {
  GetBuyerGiftFinderOptionResponseDataRecipients,
  GetBuyerGiftFinderOptionResponseDataRecipientsFromJSON,
  GetBuyerGiftFinderOptionResponseDataRecipientsFromJSONTyped,
  GetBuyerGiftFinderOptionResponseDataRecipientsToJSON,
} from './GetBuyerGiftFinderOptionResponseDataRecipients.ts';

export interface GetBuyerGiftFinderOptionResponseData {
  recipients: Array<GetBuyerGiftFinderOptionResponseDataRecipients>;
  budgets: Array<GetBuyerGiftFinderOptionResponseDataBudgets>;
}

export function GetBuyerGiftFinderOptionResponseDataFromJSON(json: any): GetBuyerGiftFinderOptionResponseData {
  return GetBuyerGiftFinderOptionResponseDataFromJSONTyped(json, false);
}

export function GetBuyerGiftFinderOptionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGiftFinderOptionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipients': ((json['recipients'] as Array<any>).map(GetBuyerGiftFinderOptionResponseDataRecipientsFromJSON)),
    'budgets': ((json['budgets'] as Array<any>).map(GetBuyerGiftFinderOptionResponseDataBudgetsFromJSON)),
  };
}

export function GetBuyerGiftFinderOptionResponseDataToJSON(value?: GetBuyerGiftFinderOptionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipients': ((value.recipients as Array<any>).map(GetBuyerGiftFinderOptionResponseDataRecipientsToJSON)),
    'budgets': ((value.budgets as Array<any>).map(GetBuyerGiftFinderOptionResponseDataBudgetsToJSON)),
  };
}

