import { exists, mapValues } from '../../runtime.ts';
import {
  ListEmailProvidersItem,
  ListEmailProvidersItemFromJSON,
  ListEmailProvidersItemFromJSONTyped,
  ListEmailProvidersItemToJSON,
} from './ListEmailProvidersItem.ts';

export interface UpdateEmailProviderResponse {
  data: ListEmailProvidersItem;
}

export function UpdateEmailProviderResponseFromJSON(json: any): UpdateEmailProviderResponse {
  return UpdateEmailProviderResponseFromJSONTyped(json, false);
}

export function UpdateEmailProviderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListEmailProvidersItemFromJSON(json['data']),
  };
}

export function UpdateEmailProviderResponseToJSON(value?: UpdateEmailProviderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListEmailProvidersItemToJSON(value.data),
  };
}

