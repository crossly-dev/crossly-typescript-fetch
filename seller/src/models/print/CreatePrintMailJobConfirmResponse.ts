import { exists, mapValues } from '../../runtime.ts';
import {
  ListPrintMailJobsItem,
  ListPrintMailJobsItemFromJSON,
  ListPrintMailJobsItemFromJSONTyped,
  ListPrintMailJobsItemToJSON,
} from './ListPrintMailJobsItem.ts';

export interface CreatePrintMailJobConfirmResponse {
  data: ListPrintMailJobsItem;
}

export function CreatePrintMailJobConfirmResponseFromJSON(json: any): CreatePrintMailJobConfirmResponse {
  return CreatePrintMailJobConfirmResponseFromJSONTyped(json, false);
}

export function CreatePrintMailJobConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobConfirmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListPrintMailJobsItemFromJSON(json['data']),
  };
}

export function CreatePrintMailJobConfirmResponseToJSON(value?: CreatePrintMailJobConfirmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListPrintMailJobsItemToJSON(value.data),
  };
}

