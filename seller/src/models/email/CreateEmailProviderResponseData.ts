import { exists, mapValues } from '../../runtime.ts';
import {
  ListEmailProvidersItem,
  ListEmailProvidersItemFromJSON,
  ListEmailProvidersItemFromJSONTyped,
  ListEmailProvidersItemToJSON,
} from './ListEmailProvidersItem.ts';

export interface CreateEmailProviderResponseData {
  credential: ListEmailProvidersItem;
  webhookUrl: string;
}

export function CreateEmailProviderResponseDataFromJSON(json: any): CreateEmailProviderResponseData {
  return CreateEmailProviderResponseDataFromJSONTyped(json, false);
}

export function CreateEmailProviderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'credential': ListEmailProvidersItemFromJSON(json['credential']),
    'webhookUrl': json['webhookUrl'],
  };
}

export function CreateEmailProviderResponseDataToJSON(value?: CreateEmailProviderResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'credential': ListEmailProvidersItemToJSON(value.credential),
    'webhookUrl': value.webhookUrl,
  };
}

