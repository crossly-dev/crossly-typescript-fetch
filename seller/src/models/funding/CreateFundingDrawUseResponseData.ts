import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingDrawsItem,
  ListFundingDrawsItemFromJSON,
  ListFundingDrawsItemFromJSONTyped,
  ListFundingDrawsItemToJSON,
} from './ListFundingDrawsItem.ts';

export interface CreateFundingDrawUseResponseData {
  draw: ListFundingDrawsItem;
  duplicate: boolean;
  approvalsNeeded?: number;
}

export function CreateFundingDrawUseResponseDataFromJSON(json: any): CreateFundingDrawUseResponseData {
  return CreateFundingDrawUseResponseDataFromJSONTyped(json, false);
}

export function CreateFundingDrawUseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawUseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'draw': ListFundingDrawsItemFromJSON(json['draw']),
    'duplicate': json['duplicate'],
    'approvalsNeeded': !exists(json, 'approvalsNeeded') ? undefined : json['approvalsNeeded'],
  };
}

export function CreateFundingDrawUseResponseDataToJSON(value?: CreateFundingDrawUseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'draw': ListFundingDrawsItemToJSON(value.draw),
    'duplicate': value.duplicate,
    'approvalsNeeded': value.approvalsNeeded,
  };
}

