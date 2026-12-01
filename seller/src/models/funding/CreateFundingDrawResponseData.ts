import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingDrawsItem,
  ListFundingDrawsItemFromJSON,
  ListFundingDrawsItemFromJSONTyped,
  ListFundingDrawsItemToJSON,
} from './ListFundingDrawsItem.ts';

export interface CreateFundingDrawResponseData {
  draw: ListFundingDrawsItem;
  duplicate: boolean;
}

export function CreateFundingDrawResponseDataFromJSON(json: any): CreateFundingDrawResponseData {
  return CreateFundingDrawResponseDataFromJSONTyped(json, false);
}

export function CreateFundingDrawResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'draw': ListFundingDrawsItemFromJSON(json['draw']),
    'duplicate': json['duplicate'],
  };
}

export function CreateFundingDrawResponseDataToJSON(value?: CreateFundingDrawResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'draw': ListFundingDrawsItemToJSON(value.draw),
    'duplicate': value.duplicate,
  };
}

