import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateEmailProviderUsRequestUsesItem,
  UpdateEmailProviderUsRequestUsesItemFromJSON,
  UpdateEmailProviderUsRequestUsesItemFromJSONTyped,
  UpdateEmailProviderUsRequestUsesItemToJSON,
} from './UpdateEmailProviderUsRequestUsesItem.ts';

export interface UpdateEmailProviderUsRequest {
  uses: Array<UpdateEmailProviderUsRequestUsesItem>;
}

export function UpdateEmailProviderUsRequestFromJSON(json: any): UpdateEmailProviderUsRequest {
  return UpdateEmailProviderUsRequestFromJSONTyped(json, false);
}

export function UpdateEmailProviderUsRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderUsRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'uses': ((json['uses'] as Array<any>).map(UpdateEmailProviderUsRequestUsesItemFromJSON)),
  };
}

export function UpdateEmailProviderUsRequestToJSON(value?: UpdateEmailProviderUsRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'uses': ((value.uses as Array<any>).map(UpdateEmailProviderUsRequestUsesItemToJSON)),
  };
}

