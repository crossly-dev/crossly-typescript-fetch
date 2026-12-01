import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingDrawsItem,
  ListFundingDrawsItemFromJSON,
  ListFundingDrawsItemFromJSONTyped,
  ListFundingDrawsItemToJSON,
} from './ListFundingDrawsItem.ts';

export interface CreateFundingDrawRejectResponseData {
  draw: ListFundingDrawsItem;
}

export function CreateFundingDrawRejectResponseDataFromJSON(json: any): CreateFundingDrawRejectResponseData {
  return CreateFundingDrawRejectResponseDataFromJSONTyped(json, false);
}

export function CreateFundingDrawRejectResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawRejectResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'draw': ListFundingDrawsItemFromJSON(json['draw']),
  };
}

export function CreateFundingDrawRejectResponseDataToJSON(value?: CreateFundingDrawRejectResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'draw': ListFundingDrawsItemToJSON(value.draw),
  };
}

