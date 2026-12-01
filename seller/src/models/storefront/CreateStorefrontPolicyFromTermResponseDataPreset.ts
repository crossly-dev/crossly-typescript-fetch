import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontPolicyFromTermResponseDataPreset {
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
}

export function CreateStorefrontPolicyFromTermResponseDataPresetFromJSON(json: any): CreateStorefrontPolicyFromTermResponseDataPreset {
  return CreateStorefrontPolicyFromTermResponseDataPresetFromJSONTyped(json, false);
}

export function CreateStorefrontPolicyFromTermResponseDataPresetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontPolicyFromTermResponseDataPreset {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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
  };
}

export function CreateStorefrontPolicyFromTermResponseDataPresetToJSON(value?: CreateStorefrontPolicyFromTermResponseDataPreset | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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
  };
}

