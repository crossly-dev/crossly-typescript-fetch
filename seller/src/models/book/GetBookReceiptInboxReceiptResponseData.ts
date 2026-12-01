import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBookReceiptInboxReceiptAcceptResponseDataReceipt,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSONTyped,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON,
} from './CreateBookReceiptInboxReceiptAcceptResponseDataReceipt.ts';
import {
  GetAnalyticExperimentResponseDataPage,
  GetAnalyticExperimentResponseDataPageFromJSON,
  GetAnalyticExperimentResponseDataPageFromJSONTyped,
  GetAnalyticExperimentResponseDataPageToJSON,
} from '../analytic/GetAnalyticExperimentResponseDataPage.ts';

export interface GetBookReceiptInboxReceiptResponseData {
  items: Array<CreateBookReceiptInboxReceiptAcceptResponseDataReceipt>;
  page: GetAnalyticExperimentResponseDataPage;
}

export function GetBookReceiptInboxReceiptResponseDataFromJSON(json: any): GetBookReceiptInboxReceiptResponseData {
  return GetBookReceiptInboxReceiptResponseDataFromJSONTyped(json, false);
}

export function GetBookReceiptInboxReceiptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookReceiptInboxReceiptResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON)),
    'page': GetAnalyticExperimentResponseDataPageFromJSON(json['page']),
  };
}

export function GetBookReceiptInboxReceiptResponseDataToJSON(value?: GetBookReceiptInboxReceiptResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON)),
    'page': GetAnalyticExperimentResponseDataPageToJSON(value.page),
  };
}

