import { exists, mapValues } from '../../runtime.ts';
export interface CreateVariationGroupRequestMembers {
  listingId: string;
  axisValue?: string;
  options?: { [key: string]: any; };
}

export function CreateVariationGroupRequestMembersFromJSON(json: any): CreateVariationGroupRequestMembers {
  return CreateVariationGroupRequestMembersFromJSONTyped(json, false);
}

export function CreateVariationGroupRequestMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupRequestMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'axisValue': !exists(json, 'axisValue') ? undefined : json['axisValue'],
    'options': !exists(json, 'options') ? undefined : json['options'],
  };
}

export function CreateVariationGroupRequestMembersToJSON(value?: CreateVariationGroupRequestMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'axisValue': value.axisValue,
    'options': value.options,
  };
}

