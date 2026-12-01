import { exists, mapValues } from '../../runtime.ts';
export interface GetListingVariationGroupResponseGroup {
  groupListingId: string;
  axisValue?: string | null;
}

export function GetListingVariationGroupResponseGroupFromJSON(json: any): GetListingVariationGroupResponseGroup {
  return GetListingVariationGroupResponseGroupFromJSONTyped(json, false);
}

export function GetListingVariationGroupResponseGroupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingVariationGroupResponseGroup {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groupListingId': json['groupListingId'],
    'axisValue': !exists(json, 'axisValue') ? undefined : json['axisValue'],
  };
}

export function GetListingVariationGroupResponseGroupToJSON(value?: GetListingVariationGroupResponseGroup | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'groupListingId': value.groupListingId,
    'axisValue': value.axisValue,
  };
}

