import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCaseResponseDataCase,
  GetBuyerCaseResponseDataCaseFromJSON,
  GetBuyerCaseResponseDataCaseFromJSONTyped,
  GetBuyerCaseResponseDataCaseToJSON,
} from './GetBuyerCaseResponseDataCase.ts';
import {
  GetBuyerCaseResponseDataMessages,
  GetBuyerCaseResponseDataMessagesFromJSON,
  GetBuyerCaseResponseDataMessagesFromJSONTyped,
  GetBuyerCaseResponseDataMessagesToJSON,
} from './GetBuyerCaseResponseDataMessages.ts';
import {
  GetBuyerCaseResponseDataPurchase,
  GetBuyerCaseResponseDataPurchaseFromJSON,
  GetBuyerCaseResponseDataPurchaseFromJSONTyped,
  GetBuyerCaseResponseDataPurchaseToJSON,
} from './GetBuyerCaseResponseDataPurchase.ts';
import {
  GetBuyerCaseResponseDataReturnShipment,
  GetBuyerCaseResponseDataReturnShipmentFromJSON,
  GetBuyerCaseResponseDataReturnShipmentFromJSONTyped,
  GetBuyerCaseResponseDataReturnShipmentToJSON,
} from './GetBuyerCaseResponseDataReturnShipment.ts';

export interface GetBuyerCaseResponseData {
  _case: GetBuyerCaseResponseDataCase;
  messages: Array<GetBuyerCaseResponseDataMessages>;
  purchase?: GetBuyerCaseResponseDataPurchase | null;
  returnShipment?: GetBuyerCaseResponseDataReturnShipment | null;
}

export function GetBuyerCaseResponseDataFromJSON(json: any): GetBuyerCaseResponseData {
  return GetBuyerCaseResponseDataFromJSONTyped(json, false);
}

export function GetBuyerCaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_case': GetBuyerCaseResponseDataCaseFromJSON(json['case']),
    'messages': ((json['messages'] as Array<any>).map(GetBuyerCaseResponseDataMessagesFromJSON)),
    'purchase': !exists(json, 'purchase') ? undefined : GetBuyerCaseResponseDataPurchaseFromJSON(json['purchase']),
    'returnShipment': !exists(json, 'returnShipment') ? undefined : GetBuyerCaseResponseDataReturnShipmentFromJSON(json['returnShipment']),
  };
}

export function GetBuyerCaseResponseDataToJSON(value?: GetBuyerCaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'case': GetBuyerCaseResponseDataCaseToJSON(value._case),
    'messages': ((value.messages as Array<any>).map(GetBuyerCaseResponseDataMessagesToJSON)),
    'purchase': GetBuyerCaseResponseDataPurchaseToJSON(value.purchase),
    'returnShipment': GetBuyerCaseResponseDataReturnShipmentToJSON(value.returnShipment),
  };
}

