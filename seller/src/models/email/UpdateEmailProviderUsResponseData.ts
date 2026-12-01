import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateEmailProviderUsResponseDataUsesItem,
  UpdateEmailProviderUsResponseDataUsesItemFromJSON,
  UpdateEmailProviderUsResponseDataUsesItemFromJSONTyped,
  UpdateEmailProviderUsResponseDataUsesItemToJSON,
} from './UpdateEmailProviderUsResponseDataUsesItem.ts';

export interface UpdateEmailProviderUsResponseData {
  id: string;
  uses: Array<UpdateEmailProviderUsResponseDataUsesItem>;
}

export function UpdateEmailProviderUsResponseDataFromJSON(json: any): UpdateEmailProviderUsResponseData {
  return UpdateEmailProviderUsResponseDataFromJSONTyped(json, false);
}

export function UpdateEmailProviderUsResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderUsResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'uses': ((json['uses'] as Array<any>).map(UpdateEmailProviderUsResponseDataUsesItemFromJSON)),
  };
}

export function UpdateEmailProviderUsResponseDataToJSON(value?: UpdateEmailProviderUsResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'uses': ((value.uses as Array<any>).map(UpdateEmailProviderUsResponseDataUsesItemToJSON)),
  };
}

