import { exists, mapValues } from '../../runtime.ts';
export interface GetPolicyResponseShippingPresets {
  summary: string;
  incomplete: boolean;
  listingCount: number;
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  isDefault: boolean;
  storefrontId?: string | null;
  kind: string;
  revision: number;
  hasDomesticRules: boolean;
  inherited?: boolean | null;
}

export function GetPolicyResponseShippingPresetsFromJSON(json: any): GetPolicyResponseShippingPresets {
  return GetPolicyResponseShippingPresetsFromJSONTyped(json, false);
}

export function GetPolicyResponseShippingPresetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyResponseShippingPresets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': json['summary'],
    'incomplete': json['incomplete'],
    'listingCount': json['listingCount'],
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'isDefault': json['isDefault'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'kind': json['kind'],
    'revision': json['revision'],
    'hasDomesticRules': json['hasDomesticRules'],
    'inherited': !exists(json, 'inherited') ? undefined : json['inherited'],
  };
}

export function GetPolicyResponseShippingPresetsToJSON(value?: GetPolicyResponseShippingPresets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': value.summary,
    'incomplete': value.incomplete,
    'listingCount': value.listingCount,
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'isDefault': value.isDefault,
    'storefrontId': value.storefrontId,
    'kind': value.kind,
    'revision': value.revision,
    'hasDomesticRules': value.hasDomesticRules,
    'inherited': value.inherited,
  };
}

