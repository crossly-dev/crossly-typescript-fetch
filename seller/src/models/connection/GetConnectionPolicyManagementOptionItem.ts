import { exists, mapValues } from '../../runtime.ts';
export interface GetConnectionPolicyManagementOptionItem {
  id: string;
  name: string;
  /**
   * Free-form hints the platform reports (payment policy, rate limits…), shown under the name.
   */
  detail?: string | null;
}

export function GetConnectionPolicyManagementOptionItemFromJSON(json: any): GetConnectionPolicyManagementOptionItem {
  return GetConnectionPolicyManagementOptionItemFromJSONTyped(json, false);
}

export function GetConnectionPolicyManagementOptionItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionPolicyManagementOptionItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
  };
}

export function GetConnectionPolicyManagementOptionItemToJSON(value?: GetConnectionPolicyManagementOptionItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'detail': value.detail,
  };
}

